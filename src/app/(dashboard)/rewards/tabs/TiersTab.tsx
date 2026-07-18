"use client";
import { useState } from "react";
import { LoyaltyTier } from "@/types";
import { Modal } from "@/components/ui/modal";
import { Crown, Edit, CheckCircle, Infinity, Plus, Trash2 } from "lucide-react";

interface Props {
  tiers: LoyaltyTier[];
  setTiers: (fn: (t: LoyaltyTier[]) => LoyaltyTier[]) => void;
}

export default function TiersTab({ tiers, setTiers }: Props) {
  const [selected, setSelected] = useState<LoyaltyTier | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<Partial<LoyaltyTier>>({});
  const [newBenefit, setNewBenefit] = useState("");

  const handleEdit = (tier: LoyaltyTier) => {
    setSelected(tier);
    setForm({ ...tier });
    setNewBenefit("");
    setIsOpen(true);
  };

  const save = () => {
    if (!selected || !form.name || form.minPoints === undefined) return;
    setTiers(prev => prev.map(t => t.id === selected.id ? { ...t, ...form } as LoyaltyTier : t));
    setIsOpen(false);
  };

  const addBenefit = () => {
    if (!newBenefit) return;
    setForm(prev => ({ ...prev, benefits: [...(prev.benefits || []), newBenefit] }));
    setNewBenefit("");
  };

  const removeBenefit = (idx: number) => {
    setForm(prev => ({ ...prev, benefits: (prev.benefits || []).filter((_, i) => i !== idx) }));
  };

  // Sort tiers by minPoints for display
  const sortedTiers = [...tiers].sort((a, b) => a.minPoints - b.minPoints);

  return (
    <div className="space-y-6">
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-foreground">Loyalty Tiers</h3>
          <p className="text-xs text-muted-foreground">Configure membership levels, points thresholds, and exclusive benefits.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {sortedTiers.map(tier => (
          <div key={tier.id} className="glass rounded-xl p-5 border border-border flex flex-col h-full relative overflow-hidden group">
            {/* Background Hex Color Hint */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full -mr-10 -mt-10 blur-2xl transition-opacity group-hover:opacity-20" style={{ backgroundColor: tier.color }} />
            
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-border bg-foreground/[0.03]">
                   <Crown className="w-4 h-4" style={{ color: tier.color }} />
                </div>
                <div>
                   <h4 className="text-sm font-bold text-foreground">{tier.name}</h4>
                   <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono mt-0.5">
                       <span>{tier.minPoints.toLocaleString()}</span>
                       <span>-</span>
                       {tier.maxPoints === null ? <Infinity className="w-3 h-3" /> : <span>{tier.maxPoints.toLocaleString()}</span>}
                       <span>pts</span>
                   </div>
                </div>
              </div>
              <button onClick={() => handleEdit(tier)} className="p-1.5 rounded-lg border border-transparent hover:border-border hover:bg-foreground/5 text-muted-foreground transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-foreground/[0.02] border border-border rounded-lg p-3 mb-4 relative z-10">
                <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Active Members</p>
                <p className="text-lg font-bold text-foreground">{tier.members.toLocaleString()}</p>
            </div>

            <div className="flex-1 relative z-10">
                <p className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Tier Benefits</p>
                <ul className="space-y-1.5">
                    {tier.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle className="w-3 h-3 mt-0.5 shrink-0" style={{ color: tier.color }} />
                            <span className="text-xs text-foreground/80">{b}</span>
                        </li>
                    ))}
                </ul>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={`Configure Tier: ${selected?.name}`}>
        {selected && (
            <div className="space-y-5">
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wide text-foreground">Tier Name</label>
                      <input type="text" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                        value={form.name || ""} onChange={e => setForm(v => ({ ...v, name: e.target.value }))} />
                  </div>
                  <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wide text-foreground">Theme Color (Hex)</label>
                      <div className="flex gap-2">
                          <input type="color" className="h-10 w-12 rounded cursor-pointer bg-transparent border-0 p-0"
                             value={form.color || "#000000"} onChange={e => setForm(v => ({ ...v, color: e.target.value }))} />
                          <input type="text" className="flex-1 bg-background border border-border rounded-lg p-2.5 text-sm font-mono text-foreground focus:outline-none focus:border-primary uppercase"
                            value={form.color || ""} onChange={e => setForm(v => ({ ...v, color: e.target.value }))} />
                      </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wide text-foreground">Minimum Points</label>
                      <input type="number" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                        value={form.minPoints ?? 0} onChange={e => setForm(v => ({ ...v, minPoints: Number(e.target.value) }))} />
                  </div>
                  <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                          <label className="text-xs font-bold uppercase tracking-wide text-foreground">Maximum Points</label>
                          <label className="text-[10px] text-muted-foreground flex items-center gap-1 cursor-pointer">
                              <input type="checkbox" checked={form.maxPoints === null} onChange={e => setForm(v => ({ ...v, maxPoints: e.target.checked ? null : 99999 }))} />
                              Infinity
                          </label>
                      </div>
                      <input type="number" disabled={form.maxPoints === null} className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary disabled:opacity-50"
                        value={form.maxPoints === null ? "" : form.maxPoints} onChange={e => setForm(v => ({ ...v, maxPoints: Number(e.target.value) }))} />
                  </div>
               </div>

               <div className="pt-4 border-t border-border space-y-3">
                   <label className="text-xs font-bold uppercase tracking-wide text-foreground">Tier Benefits</label>
                   <ul className="space-y-2">
                       {form.benefits?.map((b, i) => (
                           <li key={i} className="flex gap-2">
                               <input type="text" value={b} onChange={(e) => {
                                   const newB = [...(form.benefits || [])];
                                   newB[i] = e.target.value;
                                   setForm(v => ({ ...v, benefits: newB }));
                               }} className="flex-1 bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" />
                               <button onClick={() => removeBenefit(i)} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg shrink-0"><Trash2 className="w-4 h-4" /></button>
                           </li>
                       ))}
                   </ul>
                   <div className="flex gap-2 items-center mt-2">
                        <input type="text" placeholder="Add new benefit..." className="flex-1 bg-background border border-dashed border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                            value={newBenefit} onChange={e => setNewBenefit(e.target.value)} onKeyDown={e => e.key === 'Enter' && addBenefit()} />
                        <button onClick={addBenefit} disabled={!newBenefit} className="px-3 py-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-lg disabled:opacity-50 flex items-center justify-center shrink-0">
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
               </div>

               <div className="flex justify-end gap-3 pt-4 border-t border-border">
                  <button onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
                  <button onClick={save} disabled={!form.name} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white flex items-center gap-2">
                     <CheckCircle className="w-4 h-4" /> Save Configuration
                  </button>
               </div>
            </div>
        )}
      </Modal>
    </div>
  );
}
