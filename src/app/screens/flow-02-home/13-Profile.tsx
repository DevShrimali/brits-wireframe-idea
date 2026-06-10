import React, { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { 
  User, 
  Bell, 
  Settings, 
  LogOut, 
  ChevronRight, 
  Heart, 
  Ticket, 
  CreditCard, 
  ShieldCheck,
  Moon,
  Globe,
  Sparkles,
  Camera,
  X
} from "lucide-react";
import { Button, Card, BottomNav, PageTransition, cn } from "../../components/ui";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export default function Profile() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  // Edit Profile States
  const [profileName, setProfileName] = useState("Alex Sterling");
  const [profileEmail, setProfileEmail] = useState("alex.vibe@premium.com");
  const [profilePhone, setProfilePhone] = useState("+44 7911 123456");

  // Notifications States
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  // Preferences States
  const [selectedGenre, setSelectedGenre] = useState("Music");
  const [selectedLocation, setSelectedLocation] = useState("Manchester, UK");

  // Active Sheet State
  const [activeSheet, setActiveSheet] = useState<string | null>(null);

  const menuGroups = [
    {
      title: "Account Settings",
      items: [
        { id: "edit-profile", label: "Profile Details", icon: User, color: "text-blue-500", bg: "bg-blue-500/10" },
        { id: "notifications", label: "Notifications", icon: Bell, color: "text-orange-500", bg: "bg-orange-500/10" },
        { id: "preferences", label: "Preferences", icon: Settings, color: "text-purple-500", bg: "bg-purple-500/10" },
      ]
    },
    {
      title: "Activity",
      items: [
        { id: "tickets", label: "My Tickets", icon: Ticket, color: "text-emerald-500", bg: "bg-emerald-500/10", path: "/history" },
        { id: "favorites", label: "Wishlist", icon: Heart, color: "text-rose-500", bg: "bg-rose-500/10" },
        { id: "payments", label: "Payment Methods", icon: CreditCard, color: "text-amber-500", bg: "bg-amber-500/10" },
      ]
    },
    {
      title: "System",
      items: [
        { id: "security", label: "Security & Privacy", icon: ShieldCheck, color: "text-cyan-500", bg: "bg-cyan-500/10" },
        { id: "appearance", label: "Appearance", icon: Moon, color: "text-indigo-500", bg: "bg-indigo-500/10" },
        { id: "language", label: "Language", icon: Globe, color: "text-slate-500", bg: "bg-slate-500/10" },
      ]
    }
  ];

  const handleLogout = () => {
    setActiveSheet(null);
    toast.success("Successfully logged out!");
    navigate("/login");
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile details updated successfully!");
    setActiveSheet(null);
  };

  const handleSaveNotifications = () => {
    toast.success("Notification settings updated!");
    setActiveSheet(null);
  };

  const handleSavePreferences = () => {
    toast.success("App preferences updated!");
    setActiveSheet(null);
  };

  // Rendering Sheet Contents
  const renderEditProfile = () => (
    <form onSubmit={handleSaveProfile} className="space-y-4">
      <div className="flex flex-col items-center mb-2">
        <div className="relative h-20 w-20 rounded-full border border-primary p-0.5 bg-background group overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&h=256&auto=format&fit=crop"
            alt="Profile Avatar"
            className="h-full w-full rounded-full object-cover group-hover:scale-105 transition-transform"
          />
          <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
            <Camera className="h-5 w-5 text-white" />
          </div>
        </div>
        <span className="text-[10px] font-black uppercase text-primary tracking-widest mt-2 cursor-pointer">Change Photo</span>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-1.5 block">Full Name</label>
          <input
            type="text"
            value={profileName}
            onChange={(e) => setProfileName(e.target.value)}
            className="w-full h-12 px-4 rounded-xl bg-elevated border border-border text-foreground text-body-md font-bold focus:border-primary/50 focus:outline-none"
            required
          />
        </div>
        <div>
          <label className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-1.5 block">Email Address</label>
          <input
            type="email"
            value={profileEmail}
            onChange={(e) => setProfileEmail(e.target.value)}
            className="w-full h-12 px-4 rounded-xl bg-elevated border border-border text-foreground text-body-md font-bold focus:border-primary/50 focus:outline-none"
            required
          />
        </div>
        <div>
          <label className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-1.5 block">Phone Number</label>
          <input
            type="tel"
            value={profilePhone}
            onChange={(e) => setProfilePhone(e.target.value)}
            className="w-full h-12 px-4 rounded-xl bg-elevated border border-border text-foreground text-body-md font-bold focus:border-primary/50 focus:outline-none"
            required
          />
        </div>
      </div>

      <div className="pt-4 flex space-x-3">
        <Button 
          type="button" 
          variant="outline" 
          onClick={() => setActiveSheet(null)} 
          className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
        >
          Save Changes
        </Button>
      </div>
    </form>
  );

  const renderNotifications = () => (
    <div className="space-y-4">
      <p className="text-body-sm text-text-secondary font-medium mb-2">Configure how you would like to be notified about ticket sales, artist updates, and special discounts.</p>
      
      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
        {[
          { label: "Push Notifications", desc: "Instantly alert you about hot tickets", state: pushEnabled, setter: setPushEnabled },
          { label: "Email Newsletter", desc: "Weekly digest of top upcoming events", state: emailEnabled, setter: setEmailEnabled },
          { label: "Ticket Reminders", desc: "Reminders before ticket sales close", state: remindersEnabled, setter: setRemindersEnabled },
          { label: "Artist Alerts", desc: "Notify when favorite artists announce events", state: alertsEnabled, setter: setAlertsEnabled },
        ].map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-elevated border border-border">
            <div className="pr-4">
              <p className="text-body-md font-bold text-foreground">{item.label}</p>
              <p className="text-[10px] text-text-secondary font-medium mt-0.5 leading-tight">{item.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => item.setter(!item.state)}
              className={cn(
                "h-6 w-11 rounded-full transition-colors relative flex items-center px-0.5 flex-shrink-0 cursor-pointer",
                item.state ? "bg-primary" : "bg-muted"
              )}
            >
              <motion.div
                layout
                className="h-5 w-5 rounded-full bg-white"
                animate={{ x: item.state ? 20 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        ))}
      </div>

      <div className="pt-4 flex space-x-3">
        <Button 
          variant="outline" 
          onClick={() => setActiveSheet(null)} 
          className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSaveNotifications}
          className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
        >
          Save Settings
        </Button>
      </div>
    </div>
  );

  const renderPreferences = () => (
    <div className="space-y-4">
      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
        {/* Theme Select */}
        <div>
          <label className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-2 block">Theme</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "dark", label: "Dark Mode" },
              { id: "light", label: "Light Mode" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={cn(
                  "h-12 rounded-xl text-body-sm font-bold border transition-colors cursor-pointer",
                  theme === t.id 
                    ? "bg-primary/10 border-primary text-primary" 
                    : "bg-elevated border-border text-text-secondary hover:text-foreground"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Favorite Genre */}
        <div>
          <label className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-2 block">Preferred Genre</label>
          <div className="flex flex-wrap gap-2">
            {["Music", "Cinema", "Comedy", "Clubbing", "Student"].map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={cn(
                  "px-4 py-2 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer",
                  selectedGenre === genre 
                    ? "bg-primary text-white border-primary" 
                    : "bg-elevated border-border text-text-secondary hover:text-foreground"
                )}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Default City */}
        <div>
          <label className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-2 block">Default City</label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full h-12 px-4 rounded-xl bg-elevated border border-border text-foreground text-body-md font-bold focus:border-primary/50 focus:outline-none"
          >
            <option value="Manchester, UK" className="bg-card text-foreground">Manchester, UK</option>
            <option value="London, UK" className="bg-card text-foreground">London, UK</option>
            <option value="New York" className="bg-card text-foreground">New York</option>
            <option value="Los Angeles" className="bg-card text-foreground">Los Angeles</option>
            <option value="Miami" className="bg-card text-foreground">Miami</option>
          </select>
        </div>
      </div>

      <div className="pt-4 flex space-x-3">
        <Button 
          variant="outline" 
          onClick={() => setActiveSheet(null)} 
          className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSavePreferences}
          className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
        >
          Save Preferences
        </Button>
      </div>
    </div>
  );

  const renderLogoutConfirm = () => (
    <div className="space-y-4 text-center">
      <div className="h-16 w-16 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-2">
        <LogOut className="h-8 w-8" />
      </div>
      <div className="space-y-2 px-2">
        <p className="text-body-lg font-bold text-foreground">Log Out of Brit Vibe?</p>
        <p className="text-body-sm text-text-secondary font-medium leading-relaxed">Are you sure you want to log out? You will need to log back in to access your booked tickets and history.</p>
      </div>
      
      <div className="pt-4 flex space-x-3">
        <Button 
          variant="outline" 
          onClick={() => setActiveSheet(null)} 
          className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
        >
          Cancel
        </Button>
        <Button 
          variant="destructive"
          onClick={handleLogout}
          className="flex-1 rounded-2xl h-12 bg-red-500 hover:bg-red-600 text-white font-bold cursor-pointer"
        >
          Yes, Log Out
        </Button>
      </div>
    </div>
  );

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-32">
        {/* Header / Profile Hero */}
        <div className="relative pt-16 pb-8 px-6 text-center">
          <div className="relative inline-block mb-4">
            <div className="h-28 w-28 rounded-full border-2 border-primary p-1 bg-background relative overflow-hidden group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&h=256&auto=format&fit=crop"
                alt="Profile"
                className="h-full w-full rounded-full object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <Camera className="h-6 w-6 text-white" />
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveSheet("edit-profile")}
              className="absolute bottom-1 right-1 h-9 w-9 bg-primary rounded-full border-4 border-background flex items-center justify-center cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-white" strokeWidth={2} />
            </motion.button>
          </div>
          
          <h2 className="text-h2 font-black mb-1 text-foreground">{profileName}</h2>
          <p className="text-body-sm text-text-secondary font-medium tracking-wide">
            {profileEmail}
          </p>
          
          <div className="mt-6 flex justify-center space-x-3">
            <div className="px-4 py-2 rounded-2xl bg-elevated border border-border">
              <p className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-0.5">Vibe Rank</p>
              <p className="text-body-sm font-bold text-primary">Gold Member</p>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-elevated border border-border">
              <p className="text-[10px] font-black uppercase text-text-secondary tracking-widest mb-0.5">Points</p>
              <p className="text-body-sm font-bold text-primary">2,450 XP</p>
            </div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="px-6 space-y-8">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-4 ml-2">
                {group.title}
              </h3>
              <div className="space-y-2">
                {group.items.map((item) => (
                  <motion.button
                    key={item.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (item.path) {
                        navigate(item.path);
                      } else {
                        setActiveSheet(item.id);
                      }
                    }}
                    className="w-full flex items-center justify-between p-4 rounded-[24px] bg-elevated border border-border hover:bg-muted transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={cn("h-11 w-11 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-6", item.bg)}>
                        <item.icon className={cn("h-5 w-5", item.color)} strokeWidth={1.5} />
                      </div>
                      <span className="text-body-md font-bold text-foreground">{item.label}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-text-secondary group-hover:text-primary transition-colors" />
                  </motion.button>
                ))}
              </div>
            </div>
          ))}

          {/* Logout Button */}
          <div className="pt-4 pb-8">
            <Button 
              variant="ghost" 
              className="w-full h-14 rounded-[24px] border border-red-500/20 bg-red-500/5 text-red-500 hover:bg-red-500/10 flex items-center justify-center space-x-3 cursor-pointer"
              onClick={() => setActiveSheet("logout")}
            >
              <LogOut className="h-5 w-5" />
              <span className="font-black uppercase tracking-wider">Log Out</span>
            </Button>
            <p className="text-center mt-6 text-[10px] font-bold text-text-secondary/40 uppercase tracking-[0.3em]">
              Brit Vibe v2.4.0
            </p>
          </div>
        </div>

        {/* Bottom Sheet Drawer Modal overlay */}
        <AnimatePresence>
          {activeSheet && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveSheet(null)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
              />
              
              {/* Sheet Container */}
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-card border-t border-border rounded-t-[32px] p-6 pb-12 z-[100] focus:outline-none"
              >
                {/* Drag Handle */}
                <div className="mx-auto mb-6 h-1 w-12 rounded-full bg-muted-foreground/30" />
                
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-h2 font-black tracking-tight text-foreground">
                    {activeSheet === "edit-profile" && "Profile Details"}
                    {activeSheet === "notifications" && "Notifications"}
                    {activeSheet === "preferences" && "Preferences"}
                    {activeSheet === "logout" && "Confirm Log Out"}
                    {activeSheet === "security" && "Security & Privacy"}
                    {activeSheet === "appearance" && "Appearance"}
                    {activeSheet === "language" && "Language Select"}
                    {activeSheet === "favorites" && "My Wishlist"}
                    {activeSheet === "payments" && "Payment Methods"}
                  </h2>
                  <button 
                    onClick={() => setActiveSheet(null)}
                    className="h-8 w-8 rounded-full bg-elevated border border-border flex items-center justify-center text-text-secondary active:scale-90 transition-transform cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="text-foreground">
                  {activeSheet === "edit-profile" && renderEditProfile()}
                  {activeSheet === "notifications" && renderNotifications()}
                  {activeSheet === "preferences" && renderPreferences()}
                  {activeSheet === "logout" && renderLogoutConfirm()}
                  
                  {/* Fallback mock states for other settings */}
                  {activeSheet === "security" && (
                    <div className="space-y-4">
                      <p className="text-body-sm text-text-secondary font-medium leading-relaxed">Your account uses end-to-end encryption. Security settings, password resets, and two-factor authentication can be set up here.</p>
                      <div className="p-4 rounded-xl bg-elevated border border-border space-y-2">
                        <p className="text-body-md font-bold text-foreground">Two-Factor Authentication (2FA)</p>
                        <p className="text-[10px] text-text-secondary font-medium">Add an extra layer of protection to your tickets.</p>
                      </div>
                      <Button onClick={() => { toast.success("Security settings configured!"); setActiveSheet(null); }} className="w-full h-12">Configure 2FA</Button>
                    </div>
                  )}

                  {activeSheet === "appearance" && (
                    <div className="space-y-4">
                      <p className="text-body-sm text-text-secondary font-medium leading-relaxed">Set the overall visual style of Brit Vibe.</p>
                      <div className="grid grid-cols-2 gap-2">
                        {["dark", "light"].map((mode) => (
                          <button
                            key={mode}
                            onClick={() => { setTheme(mode); toast.success(`Switched to ${mode} mode!`); setActiveSheet(null); }}
                            className={cn("h-12 rounded-xl text-body-sm font-bold border transition-colors capitalize cursor-pointer", theme === mode ? "bg-primary/10 border-primary text-primary" : "bg-elevated border-border text-text-secondary")}
                          >
                            {mode} Theme
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeSheet === "language" && (
                    <div className="space-y-4">
                      <p className="text-body-sm text-text-secondary font-medium">Select your preferred app language.</p>
                      <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                        {["English (UK)", "English (US)", "Deutsch", "Español", "Français"].map((lang) => (
                          <button
                            key={lang}
                            onClick={() => { toast.success(`Language set to ${lang}!`); setActiveSheet(null); }}
                            className="w-full flex items-center justify-between p-4 rounded-xl bg-elevated hover:bg-muted transition-colors text-left text-body-md font-bold cursor-pointer"
                          >
                            <span className="text-foreground">{lang}</span>
                            {lang.includes("English (UK)") && <Sparkles className="h-4 w-4 text-primary" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeSheet === "favorites" && (
                    <div className="space-y-4 text-center py-6">
                      <p className="text-body-md font-bold text-foreground">My Wishlist</p>
                      <p className="text-body-sm text-text-secondary font-medium leading-relaxed">Your liked artists and events will appear here. Tap the heart icon on event details to add items.</p>
                      <Button onClick={() => setActiveSheet(null)} className="w-full h-12 mt-4">Browse Events</Button>
                    </div>
                  )}

                  {activeSheet === "payments" && (
                    <div className="space-y-4">
                      <p className="text-body-sm text-text-secondary font-medium">Manage your saved credit cards, Apple Pay, or Google Pay credentials.</p>
                      <div className="p-4 rounded-2xl bg-elevated border border-border flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-6 w-9 bg-black rounded flex items-center justify-center text-[8px] text-white font-bold">VISA</div>
                          <div>
                            <p className="text-body-md font-bold text-foreground">Apple Pay (•••• 4242)</p>
                            <p className="text-[10px] text-text-secondary font-medium">Default Payment Method</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-black uppercase text-primary tracking-widest cursor-pointer">Edit</span>
                      </div>
                      <Button onClick={() => { toast.success("Payment method added!"); setActiveSheet(null); }} variant="outline" className="w-full h-12">Add New Card</Button>
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <BottomNav />
      </div>
    </PageTransition>
  );
}
