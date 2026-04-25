import { useState } from "react"

export default function SectionContact() {
  const [form, setForm] = useState({ nom:"", email:"", tel:"", activite:"", message:"" })
  const [sent, setSent] = useState(false)

  function handle(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }

  function submit(e) {
    e.preventDefault()
    // Ici tu peux connecter à un service email (EmailJS, Formspree, etc.)
    setSent(true)
  }

  return (
    <div style={S.wrap}>
      <div style={S.inner}>
        <div style={S.head}>
          <span style={S.eyebrow}>INSCRIPTION & CONTACT</span>
          <h2 style={S.title}>Rejoignez Spentana Academy</h2>
          <div style={S.line} />
          <p style={S.sub}>Remplissez le formulaire ci-dessous ou contactez-nous directement. Notre équipe vous répondra dans les plus brefs délais.</p>
        </div>

        <div style={S.grid}>
          {/* Infos contact */}
          <div style={S.infoCol}>
            <div style={S.infoCard}>
              <div style={S.infoCardAccent} />
              <div style={S.infoCardContent}>
                <h3 style={S.infoTitle}>Nos Coordonnées</h3>
                {[
                  { icon:"📞", label:"Téléphone", value:"+261 38 06 003 53" },
                  { icon:"📧", label:"Email", value:"spentanaofficiel@gmail.com" },
                  { icon:"📍", label:"Adresse", value:"By-Pass Alasora, en face du Domaine" },
                  { icon:"🕐", label:"Horaires", value:"Lun – Sam · 08h00 – 18h00" },
                ].map((c, i) => (
                  <div key={i} style={S.contactItem}>
                    <span style={S.contactIcon}>{c.icon}</span>
                    <div>
                      <span style={S.contactLabel}>{c.label}</span>
                      <span style={S.contactValue}>{c.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={S.activitesCard}>
              <h4 style={S.activitesTitle}>Nos Activités</h4>
              {["⚽ Ecole de Foot","🏀 Ecole de Basket","🏊 Ecole de Natation","🎵 Cours de Musique"].map((a,i) => (
                <div key={i} style={S.activiteItem}>{a}</div>
              ))}
            </div>
          </div>

          {/* Formulaire */}
          <div style={S.formCard}>
            {sent ? (
              <div style={S.success}>
                <span style={S.successIcon}>✅</span>
                <h3 style={S.successTitle}>Message envoyé !</h3>
                <p style={S.successText}>Notre équipe vous contactera très prochainement.</p>
                <button onClick={() => setSent(false)} style={S.successBtn}>Envoyer un autre message</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3 style={S.formTitle}>Formulaire d'inscription</h3>
                <div style={S.row}>
                  <div style={S.field}>
                    <label style={S.label}>Nom complet *</label>
                    <input name="nom" value={form.nom} onChange={handle} required style={S.input} placeholder="Jean Rakoto" />
                  </div>
                  <div style={S.field}>
                    <label style={S.label}>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handle} required style={S.input} placeholder="jean@email.com" />
                  </div>
                </div>
                <div style={S.row}>
                  <div style={S.field}>
                    <label style={S.label}>Téléphone</label>
                    <input name="tel" value={form.tel} onChange={handle} style={S.input} placeholder="+261 XX XX XXX XX" />
                  </div>
                  <div style={S.field}>
                    <label style={S.label}>Activité souhaitée *</label>
                    <select name="activite" value={form.activite} onChange={handle} required style={S.select}>
                      <option value="">Choisir...</option>
                      <option value="foot">Ecole de Foot</option>
                      <option value="basket">Ecole de Basket</option>
                      <option value="natation">Ecole de Natation</option>
                      <option value="musique">Cours de Musique</option>
                      <option value="evenement">Événement / Location</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>
                <div style={S.field}>
                  <label style={S.label}>Message</label>
                  <textarea name="message" value={form.message} onChange={handle} style={S.textarea} rows={4} placeholder="Votre message, questions sur les horaires, tarifs..." />
                </div>
                <button type="submit" style={S.submitBtn}>Envoyer ma demande →</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const S = {
  wrap:  { background:"#F8FAFF", padding:"80px 20px" },
  inner: { maxWidth:"1100px", margin:"0 auto" },
  head:  { textAlign:"center", marginBottom:"52px" },
  eyebrow: { fontSize:"11px", fontWeight:"700", letterSpacing:"3px", color:"#3B82F6", display:"block", marginBottom:"12px", fontFamily:"'Arial',sans-serif" },
  title: { fontSize:"clamp(1.8rem,4vw,2.6rem)", fontWeight:"700", color:"#0A1E50", fontFamily:"'Georgia',serif", marginBottom:"14px" },
  line:  { width:"44px", height:"3px", background:"#3B82F6", margin:"0 auto 20px", borderRadius:"2px" },
  sub:   { fontSize:"15px", color:"#64748B", maxWidth:"540px", margin:"0 auto", lineHeight:1.75 },
  grid:  { display:"grid", gridTemplateColumns:"1fr 1.6fr", gap:"28px", alignItems:"start" },
  infoCol: { display:"flex", flexDirection:"column", gap:"16px" },
  infoCard: { display:"flex", borderRadius:"8px", border:"1px solid #E8EEF8", background:"#fff", overflow:"hidden", boxShadow:"0 2px 12px rgba(10,30,80,0.06)" },
  infoCardAccent: { width:"5px", background:"#3B82F6", flexShrink:0 },
  infoCardContent: { padding:"24px 20px", flex:1 },
  infoTitle: { fontSize:"15px", fontWeight:"700", color:"#0A1E50", fontFamily:"'Georgia',serif", marginBottom:"20px" },
  contactItem: { display:"flex", gap:"14px", alignItems:"flex-start", marginBottom:"16px" },
  contactIcon: { fontSize:"18px", flexShrink:0, marginTop:"2px" },
  contactLabel: { fontSize:"10px", fontWeight:"700", color:"#94A3B8", letterSpacing:"1.5px", textTransform:"uppercase", display:"block", fontFamily:"'Arial',sans-serif" },
  contactValue: { fontSize:"13px", color:"#334155", fontFamily:"'Arial',sans-serif", display:"block", marginTop:"2px" },
  activitesCard: { background:"#0A1E50", borderRadius:"8px", padding:"20px 24px" },
  activitesTitle: { fontSize:"12px", fontWeight:"700", color:"rgba(255,255,255,0.5)", letterSpacing:"2px", textTransform:"uppercase", fontFamily:"'Arial',sans-serif", marginBottom:"14px" },
  activiteItem: { fontSize:"13px", color:"rgba(255,255,255,0.8)", fontFamily:"'Arial',sans-serif", padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,0.07)" },
  formCard: { background:"#fff", borderRadius:"8px", padding:"36px 32px", boxShadow:"0 2px 20px rgba(10,30,80,0.08)", border:"1px solid #E8EEF8" },
  formTitle: { fontSize:"18px", fontWeight:"700", color:"#0A1E50", fontFamily:"'Georgia',serif", marginBottom:"24px" },
  row:   { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" },
  field: { display:"flex", flexDirection:"column", marginBottom:"16px" },
  label: { fontSize:"11px", fontWeight:"700", color:"#64748B", letterSpacing:"1px", textTransform:"uppercase", marginBottom:"6px", fontFamily:"'Arial',sans-serif" },
  input: { border:"1.5px solid #E2E8F0", borderRadius:"4px", padding:"10px 14px", fontSize:"14px", fontFamily:"'Arial',sans-serif", color:"#334155", outline:"none" },
  select: { border:"1.5px solid #E2E8F0", borderRadius:"4px", padding:"10px 14px", fontSize:"14px", fontFamily:"'Arial',sans-serif", color:"#334155", background:"#fff", outline:"none" },
  textarea: { border:"1.5px solid #E2E8F0", borderRadius:"4px", padding:"10px 14px", fontSize:"14px", fontFamily:"'Arial',sans-serif", color:"#334155", resize:"vertical", outline:"none" },
  submitBtn: { background:"#1D4ED8", color:"#fff", border:"none", cursor:"pointer", padding:"13px 28px", borderRadius:"4px", fontSize:"15px", fontWeight:"700", fontFamily:"'Arial',sans-serif", width:"100%", marginTop:"8px" },
  success: { display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"320px", textAlign:"center", gap:"12px" },
  successIcon: { fontSize:"3rem" },
  successTitle: { fontSize:"1.4rem", fontWeight:"700", color:"#0A1E50", fontFamily:"'Georgia',serif" },
  successText: { fontSize:"14px", color:"#64748B", fontFamily:"'Arial',sans-serif" },
  successBtn: { background:"#EFF6FF", color:"#1D4ED8", border:"1px solid #BFDBFE", cursor:"pointer", padding:"10px 20px", borderRadius:"4px", fontSize:"13px", fontWeight:"700", fontFamily:"'Arial',sans-serif", marginTop:"8px" },
}
