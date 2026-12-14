(function () {
    const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const TO = "barriemamadu015@gmail.com", P = document.body.dataset.page;
    const FORMSPREE = "https://formspree.io/f/xpprdlvz";
    /* ---------- shared header and footer ---------- */
    let U = null; try { U = JSON.parse(localStorage.getItem("gs_user") || "null") } catch (e) { }
    const NAV = [["index", "Home"], ["jobs", "Opportunities"], ["services", "Services"], ["resources", "Resources"], ["about", "About"], ["contact", "Contact"], ["saved", "Saved"]];
    
    // Function to get user initials
    function getInitials(name) {
        if (!name) return "U";
        const parts = name.trim().split(" ");
        if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
        return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }
    
    // Build account menu
    const acct = $("#acct"); 
    if (acct) {
        if (U) {
            const initials = getInitials(U.name);
            const firstName = String(U.name).replace(/[<>&"']/g, "").split(" ")[0];
            acct.innerHTML = `
                <div class="user-menu">
                    <button class="user-avatar" id="userBtn" aria-label="User menu" aria-expanded="false">
                        <span class="avatar-circle">${initials}</span>
                    </button>
                    <div class="user-dropdown" id="userDropdown" hidden>
                        <div class="user-info">
                            <strong>${String(U.name).replace(/[<>&"']/g, "")}</strong>
                            <small>${String(U.email || "").replace(/[<>&"']/g, "")}</small>
                        </div>
                        <hr>
                        <a href="profile.html">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            My Profile
                        </a>
                        <a href="saved.html">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                            </svg>
                            Saved Jobs
                        </a>
                        <hr>
                        <button id="logout" type="button">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                <polyline points="16 17 21 12 16 7"></polyline>
                                <line x1="21" y1="12" x2="9" y2="12"></line>
                            </svg>
                            Log Out
                        </button>
                    </div>
                </div>
            `;
            
            // Handle dropdown toggle
            const userBtn = $("#userBtn");
            const dropdown = $("#userDropdown");
            
            if (userBtn && dropdown) {
                userBtn.onclick = (e) => {
                    e.stopPropagation();
                    const isOpen = !dropdown.hidden;
                    dropdown.hidden = isOpen;
                    userBtn.setAttribute("aria-expanded", !isOpen);
                };
                
                // Close dropdown when clicking outside
                document.addEventListener("click", (e) => {
                    if (!dropdown.hidden && !e.target.closest(".user-menu")) {
                        dropdown.hidden = true;
                        userBtn.setAttribute("aria-expanded", "false");
                    }
                });
                
                // Close dropdown on escape key
                document.addEventListener("keydown", (e) => {
                    if (e.key === "Escape" && !dropdown.hidden) {
                        dropdown.hidden = true;
                        userBtn.setAttribute("aria-expanded", "false");
                        userBtn.focus();
                    }
                });
            }
        } else {
            acct.innerHTML = `<a href="login.html"${P == "login" ? ' aria-current="page"' : ""}>Log in</a><a class="btn" href="login.html#register">Join free</a>`;
        }
    }
    
    const lo = $("#logout"); if (lo) lo.onclick = () => { try { localStorage.removeItem("gs_user") } catch (e) { } location.href = "index.html" };
    $("#menu").onclick = () => { const o = $("#nav").classList.toggle("open"); $("#menu").setAttribute("aria-expanded", o) };
    /* ---------- dark mode ---------- */
    function setTheme(t) { document.documentElement.dataset.theme = t; try { localStorage.setItem("gs_theme", t) } catch (e) { } }
    try { const t = localStorage.getItem("gs_theme"); if (t) setTheme(t) } catch (e) { }
    $("#theme").onclick = () => { const d = document.documentElement.dataset.theme == "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme:dark)").matches); setTheme(d ? "light" : "dark") };
    /* ---------- job data (sample listings) ---------- */
    const J = (t, c, ty, f, l, d, desc, req) => ({ t, c, ty, f, l, d, desc, req });
    const JOBS = [
        J("Junior Web Developer", "Salone Tech Hub", "Job", "ICT", "Freetown", "2026-12-20", "Build and maintain websites for local clients using HTML, CSS and JavaScript.", ["Degree or diploma in ICT", "Portfolio of web projects", "Good communication"]),
        J("IT Support Intern", "Orange SL (sample)", "Internship", "ICT", "Freetown", "2026-12-05", "Help staff with hardware and software problems and learn network basics.", ["Final-year or recent ICT graduate", "Basic troubleshooting skills"]),
        J("Graduate Accountant", "Harbour Finance", "Job", "Finance", "Freetown", "2027-01-10", "Prepare ledgers, reconciliations and monthly reports under a senior accountant.", ["Degree in accounting or finance", "Excel skills", "Attention to detail"]),
        J("Banking Trainee", "Mano River Bank", "Internship", "Finance", "Bo", "2026-12-12", "Six-month rotation through customer service, credit and operations.", ["Any business-related degree", "Customer-focused attitude"]),
        J("Community Health Officer", "Health First SL", "Job", "Health", "Kenema", "2027-01-05", "Support outreach, data collection and health education in local communities.", ["Health or nursing qualification", "Willingness to travel"]),
        J("Public Health Intern", "Wellness Alliance", "Internship", "Health", "Makeni", "2026-12-28", "Assist with surveys, reports and awareness campaigns for a three-month placement.", ["Public health or related degree", "Report-writing skills"]),
        J("Teaching Assistant", "Bright Future Schools", "Job", "Education", "Freetown", "2026-12-18", "Support class teachers with lesson delivery, marking and extra tuition.", ["Degree in education or a subject area", "Patience and creativity"]),
        J("Agribusiness Trainee", "Green Fields Co-op", "Internship", "Agriculture", "Bo", "2027-01-15", "Learn farm planning, record keeping and market linkages with a growers cooperative.", ["Agriculture or business degree", "Interest in rural development"]),
        J("Data Entry Analyst", "Census Partners", "Job", "ICT", "Makeni", "2026-12-10", "Clean, enter and check survey data using spreadsheets and simple databases.", ["Strong Excel skills", "Accuracy and speed"])
    ].map((j, i) => (j.id = i, j));
    let saved = []; try { saved = JSON.parse(localStorage.getItem("gs_saved") || "[]") } catch (e) { }
    const fmt = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    const saveBtn = j => { const on = saved.includes(j.id); return `<button class="save ${on ? "on" : ""}" data-id="${j.id}" aria-pressed="${on}">${on ? "★ Saved" : "☆ Save"}</button>` };
    const LG = { "Salone Tech Hub": "salone-tech-hub", "Orange SL (sample)": "orange-sl", "Harbour Finance": "harbour-finance", "Mano River Bank": "mano-river-bank", "Health First SL": "health-first-sl", "Wellness Alliance": "wellness-alliance", "Bright Future Schools": "bright-future-schools", "Green Fields Co-op": "green-fields-coop", "Census Partners": "census-partners" };
    const logo = j => `<img class="lg" src="Images/${LG[j.c]}.png" alt="${j.c} logo" width="56" height="56" loading="lazy">`;
    const card = j => `<article class="card job"><div class="top">${logo(j)}<h3>${j.t}</h3></div><div><span class="tag ${j.ty == "Internship" ? "int" : ""}">${j.ty}</span><span class="tag">${j.f}</span></div><div class="meta">${j.c} · ${j.l}<br>Closes ${fmt(j.d)}</div><div class="row"><a class="btn ghost sm det" href="jobs.html?id=${j.id}" data-id="${j.id}">Details</a>${saveBtn(j)}</div></article>`;
    /* feature 1: search, filter and sort */
    function renderList() {
        const L = $("#list"); if (!L) return;
        const q = $("#q").value.toLowerCase(), t = $("#ft").value, f = $("#ff").value, s = $("#onlysaved").checked, o = $("#fs").value;
        const r = JOBS.filter(j => (!q || (j.t + j.c).toLowerCase().includes(q)) && (!t || j.ty == t) && (!f || j.f == f) && (!s || saved.includes(j.id)));
        r.sort((a, b) => o == "close" ? a.d.localeCompare(b.d) : b.id - a.id);
        L.innerHTML = r.map(card).join("") || "<p>No matching opportunities. Try different filters.</p>";
        $("#count").textContent = r.length + " opportunit" + (r.length == 1 ? "y" : "ies") + " found"
    }
    /* feature 2: save jobs (persists in localStorage) */
    function upd() {
        const b = $("#sc"); if (b) b.textContent = saved.length; try { localStorage.setItem("gs_saved", JSON.stringify(saved)) } catch (e) { }
        renderList(); const F = $("#featured"); if (F) F.innerHTML = JOBS.slice(0, 3).map(card).join("");
        const S = $("#savedlist"); if (S) { const r = JOBS.filter(x => saved.includes(x.id)); S.innerHTML = r.map(card).join("") || '<div class="card empty"><img src="Images/reviewing-jobs.jpg" alt="Graduate reviewing job listings" width="320" height="180"><p class="mute">No saved opportunities yet. <a href="jobs.html">Browse opportunities</a> and tap Save.</p></div>' }
    }
    /* feature 3: job detail dialog */
    const dlg = $("#dlg");
    function fillDlg(id) { const j = JOBS[id]; dlg.dataset.id = id; dlg.innerHTML = `${logo(j)}<br><span class="tag ${j.ty == "Internship" ? "int" : ""}">${j.ty}</span><span class="tag">${j.f}</span><h2 style="margin-top:10px">${j.t}</h2><p class="mute">${j.c} · ${j.l} · Closes ${fmt(j.d)}</p><p>${j.desc}</p><h3>Requirements</h3><ul>${j.req.map(r => `<li>${r}</li>`).join("")}</ul><div class="dlgrow"><a class="btn" href="profile.html">Apply</a>${saveBtn(j)}<button class="ic" id="dclose">Close</button></div>` }
    function openJob(id) { if (!dlg) return; fillDlg(id); if (!dlg.open) dlg.showModal() }
    document.addEventListener("click", e => {
        const s = e.target.closest(".save"); if (s) { const id = +s.dataset.id; saved = saved.includes(id) ? saved.filter(x => x != id) : [...saved, id]; upd(); if (dlg && dlg.open) fillDlg(id); return }
        const d = e.target.closest(".det"); if (d && dlg) { e.preventDefault(); openJob(+d.dataset.id); return }
        if (e.target.id == "dclose") dlg.close(); else if (e.target == dlg) dlg.close()
    });
    ["#q", "#ft", "#ff", "#fs", "#onlysaved"].forEach(s => { const el = $(s); if (el) el.addEventListener("input", renderList) });
    upd();
    const qid = new URLSearchParams(location.search).get("id"); if (qid !== null && JOBS[+qid]) openJob(+qid);
    /* feature 4: animated counters */
    $$("[data-n]").forEach(el => { const n = +el.dataset.n, step = Math.ceil(n / 50); let c = 0; const iv = setInterval(() => { c = Math.min(n, c + step); el.textContent = c.toLocaleString(); if (c >= n) clearInterval(iv) }, 25) });
    /* ---------- forms: validation + email ---------- */
    function validate(rules) { let ok = true; rules.forEach(([id, test, msg]) => { const el = $(id), f = el.closest(".field"), good = test(el.value.trim(), el); f.classList.toggle("bad", !good); f.querySelector(".err").textContent = good ? "" : msg; if (!good) ok = false }); return ok }
    async function mail(form, subject, data, redirectType) {
        const ok = $(".ok", form), btn = $("button[type=submit]", form), old = btn.textContent; btn.disabled = true; btn.textContent = "Sending…"; ok.style.display = "none";
        /* sends the message to Formspree (https://formspree.io/f/xpprdlvz) */
        try { 
            const r = await fetch(FORMSPREE, { 
                method: "POST", 
                headers: { "Content-Type": "application/json", Accept: "application/json" }, 
                body: JSON.stringify({ ...data, _subject: subject, _replyto: data.email }) 
            }); 
            if (!r.ok) throw 0; 
            
            // Redirect to custom success page instead of showing inline message
            const params = new URLSearchParams({
                type: redirectType || 'general',
                name: data.name || '',
                email: data.email || ''
            });
            window.location.href = `success.html?${params.toString()}`;
        }
        catch (x) { 
            // Fallback to mailto if Formspree fails
            location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(Object.entries(data).map(([k, v]) => k + ": " + v).join("\n")); 
            ok.textContent = "Your email app has opened with the message ready. Press send to deliver it.";
            ok.style.display = "block"; 
            btn.disabled = false; 
            btn.textContent = old;
        }
    }
    const em = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), nm = [["#cn", v => v.length >= 2, "Please enter your name."]];
    const cf = $("#cf"); if (cf) { const pm = new URLSearchParams(location.search).get("msg"); if (pm) $("#cm").value = pm }
    if (cf) cf.addEventListener("submit", e => {
        e.preventDefault();
        if (validate([["#cn", v => v.length >= 2, "Please enter your name."], ["#ce", em, "Enter a valid email address."], ["#cm", v => v.length >= 10, "Message must be at least 10 characters."]]))
            mail(cf, "GradStart SL message from " + $("#cn").value.trim(), { name: $("#cn").value.trim(), email: $("#ce").value.trim(), message: $("#cm").value.trim() }, 'contact')
    });
    const ef = $("#ef"); if (ef) ef.addEventListener("submit", e => {
        e.preventDefault();
        if (validate([["#en", v => v.length >= 2, "Enter the company name."], ["#ee", em, "Enter a valid email address."], ["#et", v => v.length >= 3, "Enter the job title."], ["#ey", v => v != "", "Choose a type."], ["#ed", v => v.length >= 20, "Describe the role (20+ characters)."]]))
            mail(ef, "Employer job post: " + $("#et").value.trim(), { company: $("#en").value.trim(), email: $("#ee").value.trim(), title: $("#et").value.trim(), type: $("#ey").value, description: $("#ed").value.trim() }, 'employer')
    });

    /* ---------- login / register (animated, demo only) ---------- */
    const au = $("#auth"); if (au) {
        const fin = $("#lf"), fup = $("#rf"), pi = fin.closest(".af"), pu = fup.closest(".af");
        function mode(reg) { au.classList.toggle("reg", reg); pi.inert = reg; pu.inert = !reg; $("#t-in").setAttribute("aria-selected", !reg); $("#t-up").setAttribute("aria-selected", reg); $$(".msg").forEach(m => m.className = "msg") }
        $("#goUp").onclick = $("#t-up").onclick = () => mode(true);
        $("#goIn").onclick = $("#t-in").onclick = () => mode(false);
        mode(location.hash == "#register");
        $$(".eye").forEach(b => b.onclick = () => { const i = $("#" + b.dataset.t), s = i.type == "password"; i.type = s ? "text" : "password"; b.setAttribute("aria-label", s ? "Hide password" : "Show password"); b.innerHTML = s ? "&#128584;" : "&#128065;" });
        const users = () => { try { return JSON.parse(localStorage.getItem("gs_users") || "{}") } catch (e) { return {} } };
        const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } };
        async function sha(s) { try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("gs:" + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("") } catch (e) { return btoa(unescape(encodeURIComponent("gs:" + s))) } }
        function note(f, ok, t) { const m = $(".msg", f); m.textContent = t; m.className = "msg " + (ok ? "ok2" : "no"); if (!ok) { f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake") } }
        $("#rp").addEventListener("input", () => { const v = $("#rp").value; let s = v ? (v.length >= 8) + /[A-Z]/.test(v) + /\d/.test(v) + /[^A-Za-z0-9]/.test(v) : 0; const L = ["", "Weak", "Fair", "Good", "Strong"], C = ["#d6336c", "#d6336c", "#f08c00", "#74b816", "#2b8a3e"], i = $("#meter i"); i.style.width = (s * 25) + "%"; i.style.background = C[s]; $("#mtxt").textContent = v ? "Strength: " + L[s] : "" });
        fup.addEventListener("submit", async e => {
            e.preventDefault();
            if (!validate([["#rn", v => v.length >= 2, "Please enter your name."], ["#re", em, "Enter a valid email address."], ["#rp", v => v.length >= 8 && /\d/.test(v), "At least 8 characters with a number."], ["#rc", v => v !== "" && v === $("#rp").value, "Passwords do not match."], ["#rt", (v, el) => el.checked, "Please accept the terms."]])) return;
            const u = users(), k = $("#re").value.trim().toLowerCase();
            if (u[k]) { note(fup, false, "An account with this email already exists. Try logging in."); return }
            u[k] = { name: $("#rn").value.trim(), h: await sha($("#rp").value) }; put("gs_users", u); put("gs_user", { name: u[k].name, email: k });
            note(fup, true, "Account created! Taking you to opportunities…"); setTimeout(() => location.href = "jobs.html", 1300)
        });
        fin.addEventListener("submit", async e => {
            e.preventDefault();
            if (!validate([["#le", em, "Enter a valid email address."], ["#lp", v => v.length >= 1, "Enter your password."]])) return;
            const k = $("#le").value.trim().toLowerCase(), a = users()[k];
            if (!a || a.h !== await sha($("#lp").value)) { note(fin, false, "Incorrect email or password."); return }
            put("gs_user", { name: a.name, email: k }); note(fin, true, "Welcome back, " + a.name + "! Redirecting…"); setTimeout(() => location.href = "jobs.html", 1100)
        });
    }
})();