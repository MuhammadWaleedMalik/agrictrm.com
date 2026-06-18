"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface UserRecord {
  _id: string;
  name: string;
  email: string;
  fullName: string;
  age: number;
  experience: string;
  description?: string;
  role: string;
  package: string;
  packageStatus: string;
  createdAt: string;
}

interface SiteSettings {
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
}

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"users" | "settings">("users");
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({
    contactEmail: "",
    contactPhone: "",
    contactAddress: "",
  });

  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingSettings, setLoadingSettings] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "admin") {
        toast.error("Access denied. Admins only.");
        router.replace("/");
      } else {
        fetchUsers();
        fetchSettings();
      }
    }
  }, [user, loading, router]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (res.ok) {
        setUsers(data.users || []);
      } else {
        toast.error(data.error || "Failed to load users");
      }
    } catch (err) {
      toast.error("Error loading users database");
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchSettings = async () => {
    setLoadingSettings(true);
    try {
      const res = await fetch("/api/admin/settings");
      const data = await res.json();
      if (res.ok && data.settings) {
        setSettings({
          contactEmail: data.settings.contactEmail || "",
          contactPhone: data.settings.contactPhone || "",
          contactAddress: data.settings.contactAddress || "",
        });
      } else {
        toast.error(data.error || "Failed to load settings");
      }
    } catch (err) {
      toast.error("Error loading site settings");
    } finally {
      setLoadingSettings(false);
    }
  };

  const handleDeleteUser = async (userId: string, userName: string) => {
    if (!confirm(`Are you sure you want to delete user "${userName}"? This cannot be undone.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        toast.success(`User "${userName}" deleted successfully`);
        setUsers((prev) => prev.filter((u) => u._id !== userId));
      } else {
        toast.error(data.error || "Failed to delete user");
      }
    } catch (err) {
      toast.error("Error connecting to server");
    }
  };

  const handleToggleSeizePackage = async (userId: string, currentStatus: string) => {
    const nextStatus = currentStatus === "seized" ? "active" : "seized";
    
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageStatus: nextStatus }),
      });
      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "User package status updated");
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, packageStatus: nextStatus } : u))
        );
      } else {
        toast.error(data.error || "Failed to update package status");
      }
    } catch (err) {
      toast.error("Error updating user status");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings.contactEmail || !settings.contactPhone || !settings.contactAddress) {
      return toast.error("All contact fields are required");
    }

    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();

      if (res.ok) {
        toast.success("Website configuration saved successfully");
      } else {
        toast.error(data.error || "Failed to update settings");
      }
    } catch (err) {
      toast.error("Error connecting to server");
    } finally {
      setSavingSettings(false);
    }
  };

  if (loading || !user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <i className="fas fa-spinner fa-spin text-4xl text-[#FF9500]"></i>
          <p className="text-sm font-semibold tracking-wider uppercase text-slate-400">Verifying Admin Access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#FF9500,transparent_30%)] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-6 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Admin Operations Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Manage platform users, inspect subscriptions, and configure website settings.</p>
          </div>
          
          {/* Tab Selection */}
          <div className="flex bg-slate-900 border border-white/5 p-1.5 rounded-lg">
            <button
              onClick={() => setActiveTab("users")}
              className={`px-5 py-2.5 rounded-md text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeTab === "users"
                  ? "bg-[#FF9500] text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              User Directory
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`px-5 py-2.5 rounded-md text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeTab === "settings"
                  ? "bg-[#FF9500] text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Site Settings
            </button>
          </div>
        </div>

        {/* Tab 1: User Directory */}
        {activeTab === "users" && (
          <div className="bg-slate-900 border border-white/5 rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
              <h2 className="text-xl font-bold text-white">Registered Users Directory</h2>
              <button
                onClick={fetchUsers}
                className="text-slate-400 hover:text-white transition-colors p-2 text-sm flex items-center gap-1.5 cursor-pointer"
                title="Refresh Directory"
              >
                <i className={`fas fa-rotate ${loadingUsers ? "fa-spin" : ""}`}></i> Refresh
              </button>
            </div>

            {loadingUsers ? (
              <div className="py-20 text-center">
                <i className="fas fa-spinner fa-spin text-3xl text-[#FF9500] mb-3"></i>
                <p className="text-sm text-slate-400 font-bold uppercase tracking-wider">Syncing database records...</p>
              </div>
            ) : users.length === 0 ? (
              <div className="py-20 text-center text-slate-500">
                <i className="fas fa-users-slash text-4xl mb-3"></i>
                <p>No registered users found in the system database</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950/40 border-b border-white/5 text-[12px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-4 px-6">User / Display</th>
                      <th className="py-4 px-6">Email / Age</th>
                      <th className="py-4 px-6">Experience / Bio</th>
                      <th className="py-4 px-6">Subscription Package</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {users.map((item) => (
                      <tr key={item._id} className="hover:bg-white/[0.02] transition-colors text-sm">
                        <td className="py-5 px-6">
                          <div className="font-extrabold text-white">{item.fullName}</div>
                          <div className="text-xs text-slate-500 font-mono mt-0.5">@{item.name}</div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="text-slate-300">{item.email}</div>
                          <div className="text-xs text-slate-500 mt-0.5">Age: {item.age}</div>
                        </td>
                        <td className="py-5 px-6 max-w-xs">
                          <div className="text-slate-300 font-medium truncate">{item.experience || "Not defined"}</div>
                          <div className="text-xs text-slate-500 truncate mt-0.5" title={item.description}>
                            {item.description || "No bio added"}
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          {item.package && item.package !== "none" ? (
                            <span className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase px-3 py-1.5 rounded-full border ${
                              item.package === "premium" 
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                : item.package === "standard"
                                ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            }`}>
                              <i className={`fas ${
                                item.package === "premium" ? "fa-crown" : item.package === "standard" ? "fa-wheat-awn" : "fa-seedling"
                              } text-[9px]`} />
                              {item.package}
                            </span>
                          ) : (
                            <span className="text-slate-500 text-xs font-semibold">None (Trial)</span>
                          )}
                        </td>
                        <td className="py-5 px-6">
                          {item.package && item.package !== "none" && (
                            <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                              item.packageStatus === "seized" ? "text-rose-500" : "text-emerald-500"
                            }`}>
                              <span className={`w-2 h-2 rounded-full ${
                                item.packageStatus === "seized" ? "bg-rose-500 animate-pulse" : "bg-emerald-500"
                              }`} />
                              {item.packageStatus === "seized" ? "Seized" : "Active"}
                            </span>
                          )}
                        </td>
                        <td className="py-5 px-6 text-right">
                          <div className="flex items-center justify-end gap-3">
                            {/* Seize / Unseize Toggle */}
                            {item.package && item.package !== "none" && item.role !== "admin" && (
                              <button
                                onClick={() => handleToggleSeizePackage(item._id, item.packageStatus)}
                                className={`text-[12px] font-extrabold uppercase px-3 py-1.5 rounded border transition-colors cursor-pointer ${
                                  item.packageStatus === "seized"
                                    ? "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/20"
                                    : "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border-rose-500/20"
                                }`}
                              >
                                {item.packageStatus === "seized" ? "Restore" : "Seize"}
                              </button>
                            )}

                            {/* Delete Button */}
                            {item.role !== "admin" ? (
                              <button
                                onClick={() => handleDeleteUser(item._id, item.fullName)}
                                className="text-slate-400 hover:text-rose-400 transition-colors p-2 cursor-pointer"
                                title="Delete User Account"
                              >
                                <i className="fas fa-trash-can text-base" />
                              </button>
                            ) : (
                              <span className="text-xs text-slate-500 font-mono italic pr-2">System Account</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Site Settings */}
        {activeTab === "settings" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form Column */}
            <div className="lg:col-span-7 bg-slate-900 border border-white/5 p-6 sm:p-10 rounded-2xl shadow-xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white pb-3 border-b border-white/5">Website Main Contact Info</h2>
                <p className="text-xs text-slate-400 mt-1">These values update dynamic references like the global website footer.</p>
              </div>

              {loadingSettings ? (
                <div className="py-12 text-center">
                  <i className="fas fa-spinner fa-spin text-2xl text-[#FF9500] mb-2"></i>
                  <p className="text-xs text-slate-500">Retrieving configuration settings...</p>
                </div>
              ) : (
                <form onSubmit={handleSaveSettings} className="space-y-5">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      required
                      value={settings.contactEmail}
                      onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                      placeholder="e.g. support@agrictrm.com"
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-700"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Contact Phone Number
                    </label>
                    <input
                      type="text"
                      required
                      value={settings.contactPhone}
                      onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                      placeholder="e.g. +31 20 123 4567"
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-700"
                    />
                  </div>

                  {/* Address */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Office Address
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={settings.contactAddress}
                      onChange={(e) => setSettings({ ...settings, contactAddress: e.target.value })}
                      placeholder="e.g. Keizersgracht 421, Amsterdam"
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-700 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-lg text-sm font-extrabold uppercase tracking-wider text-white bg-[#FF9500] hover:bg-[#E08500] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors shadow-lg shadow-orange-500/20 active:scale-98 cursor-pointer disabled:opacity-55"
                  >
                    {savingSettings ? (
                      <span className="flex items-center gap-2">
                        <i className="fas fa-spinner fa-spin"></i> Saving Settings...
                      </span>
                    ) : (
                      "Save Configuration"
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Guide Info Column */}
            <div className="lg:col-span-5 bg-slate-900 border border-white/5 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Administrative Guidelines</h3>
              
              <div className="space-y-4 text-sm text-slate-400 leading-relaxed">
                <div className="bg-slate-950 p-4 rounded-xl border border-white/5">
                  <h4 className="font-extrabold text-amber-500 text-xs uppercase tracking-wider mb-1">Temporary Seizure</h4>
                  <p className="text-xs">Toggling a user's subscription package to "Seized" suspends their access rights. You can reinstate their package immediately by clicking "Restore".</p>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-white/5">
                  <h4 className="font-extrabold text-[#FF9500] text-xs uppercase tracking-wider mb-1">Contact Details Integrity</h4>
                  <p className="text-xs">Updates saved here sync live. If the user visits the homepage or footer block, they see these details immediately.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
