import { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  Activity, BellRing, Cloud, Fingerprint, HeartPulse, Upload, ImagePlus,
  ZoomIn, ZoomOut, X, Check, RefreshCw
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const api = axios.create({ baseURL: API, withCredentials: true });
const capabilities = [
  { icon: Fingerprint, title: "Gesture recognition", description: "Finger-pressure sensing turns simple gestures into clear requests." },
  { icon: BellRing, title: "Emergency assistance", description: "Patients can send an alert when they need help quickly." },
  { icon: Cloud, title: "Connected care", description: "Requests are delivered remotely through cloud connectivity." },
  { icon: Activity, title: "More health signals", description: "Designed to integrate with additional health-monitoring sensors." },
];

export default function Smarthand() {
  const [imageUrl, setImageUrl] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    api.get("/api/site/smarthand-image").then(({ data }) => setImageUrl(data.url || "")).catch(() => {});
    api.get("/api/auth/me").then(({ data }) => setIsAdmin(data.user?.role === "hospitalAdmin")).catch(() => setIsAdmin(false));
  }, []);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function chooseImage(event) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(selected.type)) {
      setMessage("Please choose a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setMessage("Image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }
    setMessage("");
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
    setFile(selected);
  }

  async function saveCroppedImage() {
    if (!file || !preview) return;
    setBusy(true);
    try {
      const image = new Image();
      image.src = preview;
      await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; });
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 900;
      const context = canvas.getContext("2d");
      const scale = Math.max(canvas.width / image.width, canvas.height / image.height) * zoom;
      const width = image.width * scale;
      const height = image.height * scale;
      const extraX = Math.max(0, width - canvas.width);
      const extraY = Math.max(0, height - canvas.height);
      const x = (canvas.width - width) / 2 - (offsetX / 100) * extraX / 2;
      const y = (canvas.height - height) / 2 - (offsetY / 100) * extraY / 2;
      context.drawImage(image, x, y, width, height);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.9));
      if (!blob) throw new Error("Could not crop this image.");
      const form = new FormData();
      form.append("image", blob, "smarthand-image.jpg");
      const { data } = await api.post("/api/site/smarthand-image", form, { headers: { "Content-Type": "multipart/form-data" } });
      setImageUrl(data.url);
      setFile(null);
      setPreview("");
      setMessage("SmartHand image saved successfully.");
      if (inputRef.current) inputRef.current.value = "";
    } catch (error) {
      setMessage(error.response?.data?.message || error.message || "Image upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="relative overflow-hidden bg-blue-100 px-[5vw] py-[4rem] md:py-[3rem]">
      <div className="pointer-events-none absolute -left-[8rem] top-[3rem] h-[22rem] w-[22rem] rounded-full bg-white/60 blur-[8rem]" />
      <div className="pointer-events-none absolute -right-[8rem] bottom-0 h-[24rem] w-[24rem] rounded-full bg-blue-300/40 blur-[8rem]" />
      <div className="relative z-10 mx-auto grid max-w-[76rem] items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <h2 className="text-[2.2rem] font-bold leading-tight tracking-tight text-gray-900 sm:text-[2.8rem] md:text-[3.2rem]">
            Introducing <span className="text-blue-600">SmartHand</span>
          </h2>
          <p className="mt-3 text-[1.15rem] font-medium text-gray-700 md:text-[1.3rem]">More Than a Wearable. A New Way to Communicate.</p>
          <p className="mt-5 max-w-[42rem] leading-relaxed text-gray-600">
            SmartHand is our IoT-powered wearable communication device designed
            to help patients communicate their needs through simple finger
            gestures. Integrated with our healthcare platform, it connects
            patients with caregivers and healthcare professionals.
          </p>
          <div id="smarthand-capabilities" className="mt-8 grid gap-4 sm:grid-cols-2">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-3 rounded-2xl border border-white/60 bg-white/60 p-4 shadow-sm backdrop-blur-xl">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600"><Icon size={20} /></div>
                <div><h3 className="font-semibold text-gray-900">{title}</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">{description}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto flex aspect-[4/3] w-full max-w-[36rem] items-center justify-center overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-blue-200/80 via-white/70 to-blue-300/70 p-5 shadow-[0_20px_60px_rgba(37,99,235,0.16)] backdrop-blur-xl">
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/60 blur-3xl" />
            <div className="absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-blue-400/30 blur-3xl" />
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border-2 border-dashed border-blue-300/70 bg-white/30 text-center">
              {imageUrl ? <img src={`${API}${imageUrl}`} alt="SmartHand device" className="h-full w-full object-cover" /> : (
                <><div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 text-blue-600 shadow-md"><HeartPulse size={32} /></div>
                  <p className="font-semibold text-gray-800">SmartHand device image</p>
                  <p className="mt-1 px-5 text-sm text-gray-600">{isAdmin ? "Upload a SmartHand product photo or render." : "SmartHand wearable device"}</p></>
              )}
              {isAdmin && <button type="button" onClick={() => inputRef.current?.click()} className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:bg-blue-700">
                {imageUrl ? <RefreshCw size={16} /> : <ImagePlus size={16} />}{imageUrl ? "Replace image" : "Upload image"}
              </button>}
              <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={chooseImage} />
            </div>
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3 py-2 text-xs font-medium text-gray-700 shadow backdrop-blur-xl sm:bottom-7 sm:left-7 sm:px-4 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />Connected to MediXa
            </div>
          </div>
          {message && <p className="mt-3 text-sm text-blue-800" role="status">{message}</p>}
          {!isAdmin && <p className="mt-2 text-center text-xs text-gray-500">Hospital administrators can update the SmartHand product image.</p>}
        </div>
      </div>

      {file && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4">
        <div className="w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl">
          <div className="mb-4 flex items-center justify-between"><div><h3 className="text-lg font-semibold text-gray-900">Crop SmartHand image</h3><p className="text-sm text-gray-500">Adjust the image to fit the homepage frame.</p></div><button onClick={() => setFile(null)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100" aria-label="Close"><X /></button></div>
          <div className="mx-auto aspect-[4/3] max-h-[55vh] overflow-hidden rounded-xl bg-slate-100"><img src={preview} alt="Crop preview" className="h-full w-full object-cover" style={{ transform: `scale(${zoom}) translate(${offsetX / 4}%, ${offsetY / 4}%)` }} /></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <label className="text-sm text-gray-600">Zoom <input className="mt-1 w-full" type="range" min="1" max="3" step="0.05" value={zoom} onChange={e => setZoom(Number(e.target.value))} /></label>
            <label className="text-sm text-gray-600">Horizontal <input className="mt-1 w-full" type="range" min="-100" max="100" value={offsetX} onChange={e => setOffsetX(Number(e.target.value))} /></label>
            <label className="text-sm text-gray-600">Vertical <input className="mt-1 w-full" type="range" min="-100" max="100" value={offsetY} onChange={e => setOffsetY(Number(e.target.value))} /></label>
          </div>
          <div className="mt-5 flex flex-wrap justify-end gap-2"><button onClick={() => { setZoom(1); setOffsetX(0); setOffsetY(0); }} className="rounded-lg border px-4 py-2 text-sm">Reset</button><button onClick={() => setFile(null)} className="rounded-lg border px-4 py-2 text-sm">Cancel</button><button disabled={busy} onClick={saveCroppedImage} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{busy ? "Saving…" : <><Check size={16} /> Save image</>}</button></div>
        </div>
      </div>}
    </section>
  );
}
