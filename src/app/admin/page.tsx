"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  Calendar,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  Settings,
  Star,
  Trash2,
} from "lucide-react";
import {
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_ROOMS,
  DEFAULT_SETTINGS,
} from "@/lib/data";
import {
  loadBookings,
  loadGallery,
  loadReviews,
  loadRooms,
  loadSettings,
  saveBookings,
  saveGallery,
  saveReviews,
  saveRooms,
  saveSettings,
} from "@/lib/store";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type {
  BookingEnquiry,
  BookingStatus,
  GalleryCategory,
  GalleryPhoto,
  GuestReview,
  Room,
  SiteSettings,
} from "@/lib/types";

type Tab = "overview" | "rooms" | "bookings" | "calendar" | "gallery" | "reviews" | "settings";

export default function AdminDashboardPage() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<Tab>("overview");

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [rooms, setRooms] = useState<Room[]>(DEFAULT_ROOMS);
  const [bookings, setBookings] = useState<BookingEnquiry[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>(DEFAULT_GALLERY);
  const [reviews, setReviews] = useState<GuestReview[]>(DEFAULT_REVIEWS);

  const [newPhotoTitle, setNewPhotoTitle] = useState("");
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [newPhotoCategory, setNewPhotoCategory] = useState<GalleryCategory>("Rooms");

  const [notice, setNotice] = useState("");

  useEffect(() => {
    setSettings(loadSettings());
    setRooms(loadRooms());
    setBookings(loadBookings());
    setGallery(loadGallery());
    setReviews(loadReviews());

    const sb = getSupabaseClient();
    if (sb) {
      sb.auth.getSession().then(({ data }) => {
        if (data.session) setAuthed(true);
      });
    } else if (sessionStorage.getItem("svi_admin_session") === "1") {
      setAuthed(true);
    }
  }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 2500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const sb = getSupabaseClient();
    if (sb) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthError(error.message);
        return;
      }
      setAuthed(true);
      return;
    }
    if (!email.trim() || !password.trim()) {
      setAuthError("Please enter owner email and password.");
      return;
    }
    sessionStorage.setItem("svi_admin_session", "1");
    setAuthed(true);
  };

  const handleLogout = async () => {
    const sb = getSupabaseClient();
    if (sb) await sb.auth.signOut();
    sessionStorage.removeItem("svi_admin_session");
    setAuthed(false);
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    const next = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(next);
    saveBookings(next);
    flash(`Booking marked as ${status}.`);
  };

  const updateRoom = (id: string, patch: Partial<Room>) => {
    const next = rooms.map((r) => (r.id === id ? { ...r, ...patch } : r));
    setRooms(next);
    saveRooms(next);
    flash("Room updated.");
  };

  const addPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoTitle.trim() || !newPhotoUrl.trim()) return;
    const item: GalleryPhoto = {
      id: `gal-${Date.now()}`,
      title: newPhotoTitle.trim(),
      category: newPhotoCategory,
      imageUrl: newPhotoUrl.trim(),
      caption: newPhotoTitle.trim(),
    };
    const next = [item, ...gallery];
    setGallery(next);
    saveGallery(next);
    setNewPhotoTitle("");
    setNewPhotoUrl("");
    flash("Photo added to gallery.");
  };

  const deletePhoto = (id: string) => {
    const next = gallery.filter((p) => p.id !== id);
    setGallery(next);
    saveGallery(next);
    flash("Photo removed.");
  };

  const toggleReviewFeatured = (id: string) => {
    const next = reviews.map((r) =>
      r.id === id ? { ...r, featured: !r.featured } : r
    );
    setReviews(next);
    saveReviews(next);
    flash("Review visibility updated.");
  };

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-charcoal px-4">
        <div className="w-full max-w-md rounded-3xl border border-ivory/15 bg-ivory p-8 shadow-luxury">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-champagne">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-5 font-serif text-3xl text-charcoal">
            Owner Dashboard
          </h1>
          <p className="mt-2 text-xs text-warm-gray">
            {isSupabaseConfigured
              ? "Sign in with your Supabase owner credentials."
              : "Preview mode active (configure Supabase env vars for production auth)."}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gray">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@srivishwainternational.com"
                className="mt-1 w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm focus:border-champagne focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gray">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full rounded-xl border border-beige bg-white px-3.5 py-2.5 text-sm focus:border-champagne focus:outline-none"
              />
            </div>
            {authError && (
              <p className="text-xs font-medium text-red-700">{authError}</p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-charcoal py-3 text-xs font-semibold uppercase tracking-[0.18em] text-champagne-light hover:bg-champagne hover:text-charcoal"
            >
              Sign In
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-warm-gray hover:text-charcoal"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Website
          </Link>
        </div>
      </div>
    );
  }

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "rooms", label: "Rooms & Prices", icon: <BedDouble className="h-4 w-4" /> },
    { id: "bookings", label: "Enquiries", icon: <Calendar className="h-4 w-4" /> },
    { id: "calendar", label: "Calendar", icon: <Calendar className="h-4 w-4" /> },
    { id: "gallery", label: "Gallery", icon: <ImageIcon className="h-4 w-4" /> },
    { id: "reviews", label: "Reviews", icon: <Star className="h-4 w-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-beige bg-charcoal text-ivory">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <div>
            <p className="font-serif text-xl">{settings.businessName}</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-champagne">
              Owner Admin Panel
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-ivory/20 px-4 py-2 text-xs hover:border-champagne hover:text-champagne-light"
            >
              View Site
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-champagne px-4 py-2 text-xs font-semibold text-charcoal"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        {notice && (
          <div className="mb-5 rounded-xl border border-champagne/50 bg-champagne/15 px-4 py-2.5 text-xs font-medium text-charcoal">
            {notice}
          </div>
        )}

        <div className="mb-8 flex flex-wrap gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                tab === item.id
                  ? "bg-charcoal text-champagne-light"
                  : "border border-beige bg-white text-warm-gray hover:border-champagne hover:text-charcoal"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-beige bg-white p-6">
              <p className="text-xs uppercase tracking-wider text-warm-gray">
                Room Categories
              </p>
              <p className="mt-2 font-serif text-4xl text-charcoal">
                {rooms.length}
              </p>
            </div>
            <div className="rounded-2xl border border-beige bg-white p-6">
              <p className="text-xs uppercase tracking-wider text-warm-gray">
                Total Enquiries
              </p>
              <p className="mt-2 font-serif text-4xl text-charcoal">
                {bookings.length}
              </p>
            </div>
            <div className="rounded-2xl border border-beige bg-white p-6">
              <p className="text-xs uppercase tracking-wider text-warm-gray">
                Gallery Photos
              </p>
              <p className="mt-2 font-serif text-4xl text-charcoal">
                {gallery.length}
              </p>
            </div>
            <div className="rounded-2xl border border-beige bg-white p-6">
              <p className="text-xs uppercase tracking-wider text-warm-gray">
                Google Rating
              </p>
              <p className="mt-2 font-serif text-4xl text-champagne-dark">
                {settings.rating.toFixed(1)} ★
              </p>
            </div>
          </div>
        )}

        {tab === "rooms" && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="rounded-2xl border border-beige bg-white p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-charcoal">
                      {room.name}
                    </h3>
                    <p className="text-xs text-warm-gray">{room.bedType}</p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={room.available}
                      onChange={(e) =>
                        updateRoom(room.id, { available: e.target.checked })
                      }
                    />
                    Available
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-warm-gray">
                      Price / Night (₹)
                    </label>
                    <input
                      type="number"
                      placeholder="On Request"
                      value={room.pricePerNight ?? ""}
                      onChange={(e) =>
                        updateRoom(room.id, {
                          pricePerNight: e.target.value
                            ? Number(e.target.value)
                            : null,
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-beige px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-warm-gray">
                      Total Units
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={room.totalUnits}
                      onChange={(e) =>
                        updateRoom(room.id, {
                          totalUnits: Number(e.target.value),
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-beige px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {(tab === "bookings" || tab === "calendar") && (
          <div className="rounded-2xl border border-beige bg-white p-6">
            <h2 className="font-serif text-2xl text-charcoal">
              {tab === "bookings" ? "Booking Enquiries" : "Booking Calendar"}
            </h2>
            {bookings.length === 0 ? (
              <p className="mt-4 text-sm text-warm-gray">
                No enquiries yet. Enquiries submitted from the website booking
                form will appear here immediately.
              </p>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-beige text-[11px] uppercase tracking-wider text-warm-gray">
                      <th className="py-3 pr-4">Guest</th>
                      <th className="py-3 pr-4">Room</th>
                      <th className="py-3 pr-4">Dates</th>
                      <th className="py-3 pr-4">Guests</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b.id} className="border-b border-beige/60">
                        <td className="py-3 pr-4">
                          <p className="font-medium text-charcoal">
                            {b.guestName}
                          </p>
                          <p className="text-xs text-warm-gray">
                            {b.guestPhone}
                          </p>
                        </td>
                        <td className="py-3 pr-4">{b.roomCategory}</td>
                        <td className="py-3 pr-4 text-xs">
                          {b.checkIn} → {b.checkOut}
                        </td>
                        <td className="py-3 pr-4 text-xs">
                          {b.adults}A / {b.children}C • {b.roomsCount}R
                        </td>
                        <td className="py-3">
                          <select
                            value={b.status}
                            onChange={(e) =>
                              updateBookingStatus(
                                b.id,
                                e.target.value as BookingStatus
                              )
                            }
                            className="rounded-lg border border-beige px-2.5 py-1.5 text-xs"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === "gallery" && (
          <div className="space-y-6">
            <form
              onSubmit={addPhoto}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-beige bg-white p-5 md:grid-cols-4"
            >
              <input
                required
                placeholder="Photo title"
                value={newPhotoTitle}
                onChange={(e) => setNewPhotoTitle(e.target.value)}
                className="rounded-lg border border-beige px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Image URL (/images/...)"
                value={newPhotoUrl}
                onChange={(e) => setNewPhotoUrl(e.target.value)}
                className="rounded-lg border border-beige px-3 py-2 text-sm"
              />
              <select
                value={newPhotoCategory}
                onChange={(e) =>
                  setNewPhotoCategory(e.target.value as GalleryCategory)
                }
                className="rounded-lg border border-beige px-3 py-2 text-sm"
              >
                <option value="Exterior">Exterior</option>
                <option value="Rooms">Rooms</option>
                <option value="Bathrooms">Bathrooms</option>
                <option value="Reception">Reception</option>
                <option value="Amenities">Amenities</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-wider text-champagne-light"
              >
                <Plus className="h-4 w-4" />
                Add Photo
              </button>
            </form>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {gallery.map((p) => (
                <div
                  key={p.id}
                  className="overflow-hidden rounded-2xl border border-beige bg-white"
                >
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-36 w-full object-cover"
                  />
                  <div className="flex items-center justify-between p-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-charcoal">
                        {p.title}
                      </p>
                      <p className="text-[10px] text-warm-gray">{p.category}</p>
                    </div>
                    <button
                      onClick={() => deletePhoto(p.id)}
                      className="text-red-700 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "reviews" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-beige bg-white p-5"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-champagne-dark">
                    {r.highlight}
                  </p>
                  <p className="mt-2 text-sm text-charcoal">“{r.comment}”</p>
                </div>
                <button
                  onClick={() => toggleReviewFeatured(r.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${
                    r.featured
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-cream text-warm-gray"
                  }`}
                >
                  {r.featured ? "Visible" : "Hidden"}
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "settings" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveSettings(settings);
              flash("Contact settings saved.");
            }}
            className="max-w-2xl space-y-4 rounded-2xl border border-beige bg-white p-6"
          >
            <div>
              <label className="text-[10px] uppercase tracking-wider text-warm-gray">
                Phone
              </label>
              <input
                value={settings.phone}
                onChange={(e) =>
                  setSettings({ ...settings, phone: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-beige px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-warm-gray">
                WhatsApp Number (digits only)
              </label>
              <input
                value={settings.whatsapp}
                onChange={(e) =>
                  setSettings({ ...settings, whatsapp: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-beige px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-warm-gray">
                Address
              </label>
              <textarea
                rows={2}
                value={settings.address}
                onChange={(e) =>
                  setSettings({ ...settings, address: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-beige px-3.5 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-warm-gray">
                  Check-in
                </label>
                <input
                  value={settings.checkIn}
                  onChange={(e) =>
                    setSettings({ ...settings, checkIn: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-beige px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-warm-gray">
                  Check-out
                </label>
                <input
                  value={settings.checkOut}
                  onChange={(e) =>
                    setSettings({ ...settings, checkOut: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-beige px-3.5 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="rounded-full bg-charcoal px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light"
            >
              Save Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
