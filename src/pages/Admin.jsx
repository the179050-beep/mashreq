import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle, Clock, RefreshCw, LogOut, Eye, EyeOff, User, Key, Smartphone } from "lucide-react";

export default function Admin() {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPasswords, setShowPasswords] = useState({});

  useEffect(() => {
    if (sessionStorage.getItem("admin_auth") !== "1") {
      navigate("/login");
      return;
    }
    loadSubmissions();
    const interval = setInterval(loadSubmissions, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadSubmissions = async () => {
    const data = await base44.entities.Submission.list("-created_date", 50);
    setSubmissions(data);
    setLoading(false);
  };

  const handleAction = async (id, status) => {
    await base44.entities.Submission.update(id, { status });
    loadSubmissions();
  };

  const togglePassword = (id) => {
    setShowPasswords(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const statusConfig = {
    pending: { label: "Pending", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    approved: { label: "Approved", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
    rejected: { label: "Rejected", color: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
  };

  return (
    <div className="min-h-screen bg-muted/30 font-body">
      <header className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={loadSubmissions} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
            <Button variant="ghost" size="sm" onClick={() => { sessionStorage.removeItem("admin_auth"); navigate("/login"); }} className="gap-2 text-destructive">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {["pending", "approved", "rejected"].map(status => {
            const count = submissions.filter(s => s.status === status).length;
            const cfg = statusConfig[status];
            const Icon = cfg.icon;
            return (
              <Card key={status}>
                <CardContent className="p-5 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cfg.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{count}</div>
                    <div className="text-sm text-muted-foreground">{cfg.label}</div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
          </div>
        ) : submissions.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center text-muted-foreground">
              No submissions yet.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {submissions.map(sub => {
              const cfg = statusConfig[sub.status] || statusConfig.pending;
              const Icon = cfg.icon;
              return (
                <Card key={sub.id} className="overflow-hidden">
                  <CardContent className="p-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <Badge className={`${cfg.color} border gap-1`}>
                            <Icon className="w-3 h-3" />
                            {cfg.label}
                          </Badge>
                          <Badge variant="outline" className="gap-1">
                            Step: {sub.step}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(sub.created_date).toLocaleString()}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground shrink-0" />
                            <span className="font-medium">{sub.username}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Key className="w-4 h-4 text-muted-foreground shrink-0" />
                            <span className="font-mono text-sm">
                              {showPasswords[sub.id] ? sub.password : "••••••••"}
                            </span>
                            <button onClick={() => togglePassword(sub.id)} className="text-muted-foreground hover:text-foreground">
                              {showPasswords[sub.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          {sub.otp && (
                            <div className="flex items-center gap-2">
                              <Smartphone className="w-4 h-4 text-muted-foreground shrink-0" />
                              <span className="font-mono font-bold tracking-widest">{sub.otp}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {sub.status === "pending" && (
                        <div className="flex items-center gap-2 shrink-0">
                          <Button size="sm" onClick={() => handleAction(sub.id, "approved")} className="bg-emerald-600 hover:bg-emerald-700 gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleAction(sub.id, "rejected")} className="gap-1">
                            <XCircle className="w-4 h-4" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}