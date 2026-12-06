import { useState } from 'react';
import {
  User, Lock, Globe, Bell, Mail, Shield, Save, Check,
  Eye, EyeOff, Moon, Sun, ChevronRight, Sliders
} from 'lucide-react';
import { motion } from 'framer-motion';

const languages = [
  'English', 'Hindi', 'Bengali', 'Tamil', 'Telugu',
  'Marathi', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi',
];

function Toggle({
  label, desc, checked, onChange,
}: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <div>
        <p className="text-sm font-medium text-gray-200">{label}</p>
        <p className="text-xs text-gray-400 mt-0.5 font-light">{desc}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex w-11 h-6 rounded-full transition-all duration-300 flex-shrink-0 cursor-pointer ${
          checked ? 'bg-gold-500 shadow-[0_0_12px_rgba(212,175,55,0.4)]' : 'bg-white/10 border border-white/20'
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-graphite-950 shadow-sm transition-all duration-300 ${
            checked ? 'left-6 bg-graphite-950' : 'left-1 bg-white'
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('personal');
  const [saved, setSaved] = useState(false);

  // Password
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Language & Theme
  const [language, setLanguage] = useState('English');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Notification Prefs
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSMS, setNotifSMS] = useState(false);
  const [notifCaseUpdates, setNotifCaseUpdates] = useState(true);
  const [notifHearings, setNotifHearings] = useState(true);
  const [notifDocuments, setNotifDocuments] = useState(true);
  const [notifSystem, setNotifSystem] = useState(false);

  // Email Prefs
  const [emailNewsletter, setEmailNewsletter] = useState(false);
  const [emailDigest, setEmailDigest] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);

  // Security
  const [twoFA, setTwoFA] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(true);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const tabs = [
    { id: 'personal', icon: User, label: 'Personal Info' },
    { id: 'password', icon: Lock, label: 'Change Password' },
    { id: 'language', icon: Globe, label: 'Language & Theme' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'email', icon: Mail, label: 'Email Preferences' },
    { id: 'security', icon: Shield, label: 'Security' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-5xl mx-auto space-y-8 min-h-screen"
    >
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Sliders size={13} className="text-gold-400" /> Platform Preferences
        </div>
        <h1 className="text-3xl lg:text-4xl font-playfair font-bold text-white">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your account preferences, security credentials, and interface options</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card-glass-3d rounded-2xl p-2.5 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <tab.icon size={15} />
                  {tab.label}
                </div>
                <ChevronRight size={13} className="text-gray-500" />
              </button>
            ))}
          </div>
        </div>

        {/* Panel */}
        <div className="lg:col-span-3">
          <div className="card-glass-3d rounded-2xl p-6 md:p-8 space-y-6">

            {activeTab === 'personal' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-lg font-playfair font-bold text-white flex items-center gap-2.5 mb-5">
                  <User size={18} className="text-gold-400" /> Personal Information
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">First Name</label>
                    <input className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold-500/50" placeholder="Enter first name" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Last Name</label>
                    <input className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold-500/50" placeholder="Enter last name" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                    <input type="email" className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold-500/50" placeholder="your@email.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
                    <input className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold-500/50" placeholder="+91 9XXXXXXXXX" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Address / Jurisdiction</label>
                    <textarea rows={3} className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white resize-none focus:outline-none focus:border-gold-500/50" placeholder="Enter your full address" />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'password' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-lg font-playfair font-bold text-white flex items-center gap-2.5 mb-5">
                  <Lock size={18} className="text-gold-400" /> Change Security Password
                </h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Current Password</label>
                    <div className="relative">
                      <input
                        type={showCurrent ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-sm text-white focus:outline-none focus:border-gold-500/50"
                        placeholder="Enter current password"
                      />
                      <button
                        onClick={() => setShowCurrent(!showCurrent)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                      >
                        {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">New Password</label>
                    <div className="relative">
                      <input
                        type={showNew ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-sm text-white focus:outline-none focus:border-gold-500/50"
                        placeholder="Enter new password"
                      />
                      <button
                        onClick={() => setShowNew(!showNew)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                      >
                        {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold-500/50"
                      placeholder="Confirm new password"
                    />
                  </div>
                  {newPassword && confirmPassword && newPassword !== confirmPassword && (
                    <p className="text-xs text-red-400">Passwords do not match</p>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'language' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-lg font-playfair font-bold text-white flex items-center gap-2.5 mb-5">
                  <Globe size={18} className="text-gold-400" /> Language & Theme
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Interface Language</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {languages.map((lang) => (
                        <button
                          key={lang}
                          onClick={() => setLanguage(lang)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                            language === lang
                              ? 'bg-gold-500/20 text-gold-300 border-gold-500/40 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                              : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Display Theme</label>
                    <div className="flex gap-3">
                      {(['dark', 'light'] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTheme(t)}
                          className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            theme === t
                              ? 'bg-gold-500/20 text-gold-300 border-gold-500/40 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                              : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {t === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
                          {t === 'dark' ? 'Dark Mode' : 'Light Mode'}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-gray-500 mt-2 font-light">Theme adjustments apply across judicial dashboard widgets on subsequent reload.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-lg font-playfair font-bold text-white flex items-center gap-2.5 mb-5">
                  <Bell size={18} className="text-gold-400" /> Notification Channels & Events
                </h2>
                <div className="space-y-5">
                  <div className="p-5 rounded-2xl bg-black/25 border border-white/5 space-y-3">
                    <p className="text-xs font-bold text-gray-300 uppercase tracking-wider">Transmission Channels</p>
                    <Toggle label="Email Notifications" desc="Receive case updates and alerts via email" checked={notifEmail} onChange={setNotifEmail} />
                    <Toggle label="SMS Notifications" desc="Receive urgent hearing alerts via SMS" checked={notifSMS} onChange={setNotifSMS} />
                  </div>
                  <div className="p-5 rounded-2xl bg-black/25 border border-white/5 space-y-3">
                    <p className="text-xs font-bold text-gray-300 uppercase tracking-wider">Dispatch Event Types</p>
                    <Toggle label="Case Updates" desc="When docket entries or order sheets are updated" checked={notifCaseUpdates} onChange={setNotifCaseUpdates} />
                    <Toggle label="Hearing Reminders" desc="Automated reminders 24 hours prior to scheduled hearings" checked={notifHearings} onChange={setNotifHearings} />
                    <Toggle label="Document Status" desc="When submitted drafts or petitions are certified" checked={notifDocuments} onChange={setNotifDocuments} />
                    <Toggle label="System Announcements" desc="Platform maintenance and scheduled judicial portal updates" checked={notifSystem} onChange={setNotifSystem} />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'email' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-lg font-playfair font-bold text-white flex items-center gap-2.5 mb-5">
                  <Mail size={18} className="text-gold-400" /> Email Dispatch Preferences
                </h2>
                <div className="p-5 rounded-2xl bg-black/25 border border-white/5 space-y-3">
                  <Toggle label="Newsletter" desc="Monthly jurisprudential newsletter with legal updates and case notes" checked={emailNewsletter} onChange={setEmailNewsletter} />
                  <Toggle label="Weekly Digest" desc="Weekly synthesis of your court cases and AI consultation metrics" checked={emailDigest} onChange={setEmailDigest} />
                  <Toggle label="Urgent Alerts" desc="Immediate high-priority email for urgent judgment deadlines and orders" checked={emailAlerts} onChange={setEmailAlerts} />
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-lg font-playfair font-bold text-white flex items-center gap-2.5 mb-5">
                  <Shield size={18} className="text-gold-400" /> Security & Access Controls
                </h2>
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-black/25 border border-white/5 space-y-3">
                    <Toggle label="Two-Factor Authentication (2FA)" desc="Require TOTP security passkey at sign-in" checked={twoFA} onChange={setTwoFA} />
                    <Toggle label="Login Alerts" desc="Dispatch security notification upon unexpected device login" checked={loginAlerts} onChange={setLoginAlerts} />
                  </div>
                  <div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/20 space-y-2">
                    <p className="text-xs font-bold text-red-400 uppercase tracking-wider">Account Decommissioning</p>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">Deleting your account is permanent. All active filings and private drafts will be archived per court preservation protocols.</p>
                    <div className="pt-2">
                      <button className="px-4 py-2 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-semibold hover:bg-red-500/25 transition-all cursor-pointer">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="pt-5 border-t border-white/[0.08] flex justify-end">
              <button
                onClick={handleSave}
                className={`py-3 px-6 rounded-xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-lg ${
                  saved 
                    ? 'bg-emerald-500 text-graphite-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                    : 'bg-gradient-to-r from-gold-400 to-gold-600 text-graphite-950 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]'
                }`}
              >
                {saved ? <Check size={16} /> : <Save size={16} />}
                {saved ? 'Preferences Saved!' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
