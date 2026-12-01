"use client";

import { type FormEvent, useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AdminItemContainer from "@/app/components/common/AdminItemContainer";

// Settings card: the WhatsApp number that Flood Barrier Selector spec pack requests are sent to.
const SpecPackWhatsapp = () => {
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/api/admin/settings/spec-pack")
      .then((res) => res.json())
      .then((json) => {
        if (live && json.success) setNumber(json.data.whatsappNumber);
      })
      .catch(() => {})
      .finally(() => live && setLoading(false));
    return () => {
      live = false;
    };
  }, []);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings/spec-pack", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ whatsappNumber: number }),
      });
      const json = await res.json();
      if (json.success) setNumber(json.data.whatsappNumber);
      alert(json.message);
    } catch {
      alert("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminItemContainer>
      <Label main>Spec Pack WhatsApp</Label>
      <form className="flex flex-col gap-5 p-5" onSubmit={save}>
        <div className="space-y-4">
          <Label htmlFor="spec-pack-whatsapp">WhatsApp number</Label>
          <Input
            id="spec-pack-whatsapp"
            inputMode="tel"
            placeholder="971501234567"
            value={number}
            disabled={loading}
            onChange={(e) => setNumber(e.target.value)}
          />
          <p className="text-[14px] text-gray-500">
            When a visitor requests the spec pack in the Flood Barrier Selector (Resources page), WhatsApp opens
            with their details addressed to this number. Enter it with the country code, digits only. Leave it
            empty to turn WhatsApp off.
          </p>
        </div>
        <Button type="submit" disabled={loading || saving} className="w-full cursor-pointer text-white text-[16px]">
          {saving ? "Saving..." : "Save"}
        </Button>
      </form>
    </AdminItemContainer>
  );
};

export default SpecPackWhatsapp;
