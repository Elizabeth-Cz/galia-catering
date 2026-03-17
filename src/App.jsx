import { useState, useRef } from "react";
import "./App.css";
import exportPDF from "./exportPDF";
import galiaLogo from "./assets/galia.png";

function App() {
  const previewRef = useRef();
  const [exporting, setExporting] = useState(false);
  const [activeTab, setActiveTab] = useState("global");

  const [companyInfo, setCompanyInfo] = useState({
    name: "גליה ק.ח בע״מ",
    registrationNo: "515965457",
    bankDetails: "בנק דיסקונט (11), סניף 526, מסק חשבון 67400",
    contactInfo: "איש קשר מסעדה:\nאביב:  0509882292",
  });

  const [client, setClient] = useState({ name: "", phone: "" });

  const [event, setEvent] = useState({
    date: "",
    noOfGuests: "",
    location: "",
    type: "",
  });

  const [menuItems, setMenuItems] = useState({
    starters: "",
    mains: "",
    sides: "",
    salads: "",
    drinks: "",
    extras: "",
  });

  const [pricing, setPricing] = useState({
    pricePerPerson: "",
    drinksPerPerson: "",
    deliveryFee: "",
    globalTotal: "",
  });

  const [comments, setComments] = useState("");

  const calculateTotal = () => {
    const perPerson =
      parseFloat(pricing.pricePerPerson || 0) +
      parseFloat(pricing.drinksPerPerson || 0);
    const guests = parseFloat(event.noOfGuests || 0);
    const delivery = parseFloat(pricing.deliveryFee || 0);
    return perPerson * guests + delivery;
  };

  const displayTotal =
    activeTab === "global"
      ? parseFloat(pricing.globalTotal || 0)
      : calculateTotal();

  const handleExport = async () => {
    setExporting(true);
    try {
      const filename = `${client.name || "לקוח"} - ${event.date || "הצעת מחיר"}`;
      await exportPDF(previewRef.current, filename);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div>
      {/* ── FORM ── */}
      <div className="form-page">
        <h1 style={{ textAlign: "right", fontSize: "1.3rem", fontWeight: 700, color: "#1f2937", margin: "0.5rem 0" }}>
          הקוסקוס של גליה — הצעת מחיר
        </h1>

        {/* Client */}
        <div className="section-card">
          <div className="section-title">פרטי הלקוח</div>
          <input
            className="field-input"
            type="text"
            placeholder="שם הלקוח"
            value={client.name}
            onChange={(e) => setClient({ ...client, name: e.target.value })}
          />
          <input
            className="field-input"
            type="tel"
            placeholder="טלפון איש קשר"
            value={client.phone}
            onChange={(e) => setClient({ ...client, phone: e.target.value })}
          />
        </div>

        {/* Event */}
        <div className="section-card">
          <div className="section-title">פרטי האירוע</div>
          <input
            className="field-input"
            type="text"
            placeholder="סוג האירוע"
            value={event.type}
            onChange={(e) => setEvent({ ...event, type: e.target.value })}
          />
          <input
            className="field-input"
            type="text"
            placeholder="תאריך האירוע"
            value={event.date}
            onChange={(e) => setEvent({ ...event, date: e.target.value })}
          />
          <input
            className="field-input"
            type="number"
            placeholder="מספר אורחים"
            min="0"
            value={event.noOfGuests}
            onChange={(e) => setEvent({ ...event, noOfGuests: e.target.value })}
          />
          <input
            className="field-input"
            type="text"
            placeholder="כתובת למשלוח"
            value={event.location}
            onChange={(e) => setEvent({ ...event, location: e.target.value })}
          />
        </div>

        {/* Menu */}
        <div className="section-card">
          <div className="section-title">תפריט האירוע</div>
          <textarea
            className="field-textarea"
            placeholder="ראשונות"
            value={menuItems.starters}
            onChange={(e) => setMenuItems({ ...menuItems, starters: e.target.value })}
          />
          <textarea
            className="field-textarea"
            placeholder="עיקריות"
            value={menuItems.mains}
            onChange={(e) => setMenuItems({ ...menuItems, mains: e.target.value })}
          />
          <textarea
            className="field-textarea"
            placeholder="תוספות"
            value={menuItems.sides}
            onChange={(e) => setMenuItems({ ...menuItems, sides: e.target.value })}
          />
          <textarea
            className="field-textarea"
            placeholder="סלטים"
            value={menuItems.salads}
            onChange={(e) => setMenuItems({ ...menuItems, salads: e.target.value })}
          />
          <textarea
            className="field-textarea"
            placeholder="משקאות"
            value={menuItems.drinks}
            onChange={(e) => setMenuItems({ ...menuItems, drinks: e.target.value })}
          />
          <textarea
            className="field-textarea"
            placeholder="הערות / תוספות נוספות"
            value={menuItems.extras}
            onChange={(e) => setMenuItems({ ...menuItems, extras: e.target.value })}
          />
        </div>

        {/* Pricing */}
        <div className="section-card">
          <div className="section-title">מחירים</div>
          <div className="tabs-row">
            <button
              className={`tab-btn ${activeTab === "global" ? "active" : ""}`}
              onClick={() => setActiveTab("global")}
            >
              גלובלי
            </button>
            <button
              className={`tab-btn ${activeTab === "perPerson" ? "active" : ""}`}
              onClick={() => setActiveTab("perPerson")}
            >
              מחיר לאדם
            </button>
          </div>

          {activeTab === "global" && (
            <input
              className="field-input"
              type="number"
              min="0"
              placeholder="סכום כולל ₪"
              value={pricing.globalTotal}
              onChange={(e) => setPricing({ ...pricing, globalTotal: e.target.value })}
            />
          )}

          {activeTab === "perPerson" && (
            <>
              <div className="per-person-grid">
                <div>
                  <label>מס׳ אורחים</label>
                  <input className="field-input" type="number" value={event.noOfGuests} disabled />
                </div>
                <div>
                  <label>מחיר לאדם ₪</label>
                  <input
                    className="field-input"
                    type="number"
                    min="0"
                    value={pricing.pricePerPerson}
                    onChange={(e) => setPricing({ ...pricing, pricePerPerson: e.target.value })}
                  />
                </div>
                <div>
                  <label>שתייה לאדם ₪</label>
                  <input
                    className="field-input"
                    type="number"
                    min="0"
                    value={pricing.drinksPerPerson}
                    onChange={(e) => setPricing({ ...pricing, drinksPerPerson: e.target.value })}
                  />
                </div>
              </div>
              <label style={{ fontSize: "0.8rem", color: "#6b7280" }}>משלוח ₪</label>
              <input
                className="field-input"
                type="number"
                min="0"
                value={pricing.deliveryFee}
                onChange={(e) => setPricing({ ...pricing, deliveryFee: e.target.value })}
              />
              <div className="total-box">
                <div className="total-amount">₪{calculateTotal().toLocaleString()}</div>
                <div className="total-breakdown">
                  ({event.noOfGuests || 0} אורחים × ₪
                  {parseFloat(pricing.pricePerPerson || 0) + parseFloat(pricing.drinksPerPerson || 0)} + משלוח ₪{pricing.deliveryFee || 0})
                </div>
              </div>
            </>
          )}

          <textarea
            className="field-textarea"
            placeholder="הערות לגבי התמחור"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
          />
        </div>

        {/* Company contact */}
        <div className="section-card">
          <div className="section-title">פרטי איש קשר</div>
          <textarea
            className="field-textarea"
            value={companyInfo.contactInfo}
            onChange={(e) => setCompanyInfo({ ...companyInfo, contactInfo: e.target.value })}
          />
        </div>
      </div>

      {/* ── ON-SCREEN PREVIEW (scaled) ── */}
      <div className="preview-wrapper">
        <p className="preview-label">תצוגה מקדימה</p>
        <div>
          <div className="preview-scaler">
            <PreviewDoc
              previewRef={null}
              client={client}
              event={event}
              menuItems={menuItems}
              pricing={pricing}
              comments={comments}
              activeTab={activeTab}
              displayTotal={displayTotal}
              companyInfo={companyInfo}
              logo={galiaLogo}
            />
          </div>
        </div>
      </div>

      {/* ── HIDDEN FULL-RES CAPTURE TARGET ── */}
      <div style={{ position: "fixed", left: "-9999px", top: 0, zIndex: -1 }}>
        <PreviewDoc
          previewRef={previewRef}
          client={client}
          event={event}
          menuItems={menuItems}
          pricing={pricing}
          comments={comments}
          activeTab={activeTab}
          displayTotal={displayTotal}
          companyInfo={companyInfo}
          logo={galiaLogo}
        />
      </div>

      <button className="download-btn" onClick={handleExport} disabled={exporting}>
        {exporting ? "מייצא..." : "הורד כ-PDF"}
      </button>
    </div>
  );
}

function PreviewDoc({ previewRef, client, event, menuItems, pricing, comments, activeTab, displayTotal, companyInfo, logo }) {
  const menuSections = [
    { key: "starters", label: "ראשונות" },
    { key: "mains", label: "עיקריות" },
    { key: "sides", label: "תוספות" },
    { key: "salads", label: "סלטים" },
    { key: "drinks", label: "משקאות" },
  ];

  const filledSections = menuSections.filter((s) => menuItems[s.key]);

  return (
    <div className="preview-doc" ref={previewRef} dir="rtl">
      {/* Logo */}
      <div className="logo-wrap">
        <img src={logo} alt="גליה קוסקוס" />
      </div>

      {/* Header */}
      {(client.name || client.phone) && (
        <div style={{ marginBottom: "0.75rem" }}>
          {client.name && <p>לכבוד: <strong>{client.name}</strong></p>}
          {client.phone && <p>טלפון: {client.phone}</p>}
        </div>
      )}

      {event.type && <h2>הצעת מחיר ל{event.type}</h2>}

      {(event.date || event.noOfGuests || event.location) && (
        <div style={{ marginBottom: "0.75rem" }}>
          {event.date && <p>תאריך: {event.date}</p>}
          {event.noOfGuests && <p>מספר אורחים: {event.noOfGuests}</p>}
          {event.location && <p>כתובת למשלוח: {event.location}</p>}
        </div>
      )}

      {/* Menu */}
      {filledSections.length > 0 && (
        <>
          <hr className="divider" />
          <h3>תפריט</h3>
          <div className="menu-grid">
            {filledSections.map((s) => (
              <div key={s.key}>
                <h4>{s.label}</h4>
                <p style={{ whiteSpace: "pre-line" }}>{menuItems[s.key]}</p>
              </div>
            ))}
          </div>
          {menuItems.extras && (
            <p style={{ marginTop: "0.5rem", whiteSpace: "pre-line" }}>{menuItems.extras}</p>
          )}
        </>
      )}

      {/* Total */}
      <hr className="divider" />
      <div className="total-section">
        <h3 style={{ margin: 0 }}>סה״כ לתשלום: ₪{displayTotal.toLocaleString()}</h3>
        {activeTab === "perPerson" && event.noOfGuests && (
          <p style={{ fontSize: "0.85rem", color: "#6b7280", margin: "0.25rem 0 0" }}>
            ({event.noOfGuests} אורחים × ₪
            {parseFloat(pricing.pricePerPerson || 0) + parseFloat(pricing.drinksPerPerson || 0)} + משלוח ₪{pricing.deliveryFee || 0})
          </p>
        )}
        {comments && <p style={{ marginTop: "0.5rem" }}>{comments}</p>}
      </div>

      {/* Contact */}
      {companyInfo.contactInfo && (
        <div style={{ marginTop: "1rem", whiteSpace: "pre-line" }}>
          <p>{companyInfo.contactInfo}</p>
        </div>
      )}

      {/* Company info */}
      <div style={{ marginTop: "0.75rem" }}>
        <p>{companyInfo.name}</p>
        <p>ח.פ: {companyInfo.registrationNo}</p>
        <p>{companyInfo.bankDetails}</p>
      </div>

      {/* Footer */}
      <div className="doc-footer">
        <p>הקוסקוס של גליה | הדקל 56 תל מונד | טל: 09-8859900 / 5236*</p>
      </div>
    </div>
  );
}

export default App;
