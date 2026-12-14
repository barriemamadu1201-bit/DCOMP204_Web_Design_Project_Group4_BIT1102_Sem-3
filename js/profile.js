/* Student profile: 4-step form, validation, skill tags, CV upload + preview, draft saving */
(function () {
    const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const steps = $$("fieldset"), pills = $$(".steps li"); let cur = 0, skills = [], url = null;
    const em = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const R = [
        [["#pn", v => v.length >= 2, "Enter your full name."], ["#pe", em, "Enter a valid email address."], ["#pp", v => /^\+232\d{8}$/.test(v), "Use the format +23276123456."], ["#pd", v => v != "", "Choose your district."]],
        [["#pu", v => v.length >= 3, "Enter your university or college."], ["#pg", v => v.length >= 3, "Enter your programme."], ["#pl", v => v != "", "Choose your level."], ["#pc", v => v.length >= 2, "Enter your class or GPA."]],
        [["#ps", () => skills.length >= 1, "Add at least one skill."], ["#pt", v => v.length >= 3, "Enter your capstone project title."], ["#pa", v => v.length >= 30 && v.length <= 1000, "Abstract must be 30 to 1,000 characters."], ["#pf", (v, el) => !el.files[0] || (/\.(pdf|docx?)$/i.test(el.files[0].name) && el.files[0].size <= 5242880), "CV must be PDF or Word, max 5 MB."]],
        [["#pr", v => v.length >= 3, "Enter the role you want."], ["#pv", v => v != "", "Choose your availability."], ["#pk", (v, el) => el.checked, "Please agree before submitting."]]];
    function validate(n) { let ok = true; R[n].forEach(([id, t, m]) => { const el = $(id), f = el.closest(".field"), g = t(el.value.trim(), el); f.classList.toggle("bad", !g); f.querySelector(".err").textContent = g ? "" : m; if (!g) ok = false }); return ok }
    function show(n, sc) { cur = n; steps.forEach((s, i) => s.classList.toggle("on", i == n)); pills.forEach((p, i) => { p.classList.toggle("on", i == n); p.classList.toggle("done", i < n) }); $(".progress i").style.width = (n + 1) * 25 + "%"; $("#pct").textContent = (n + 1) * 25 + "% complete"; $("#back").style.visibility = n ? "visible" : "hidden"; $("#next").textContent = n == 3 ? "Submit profile" : "Save & continue"; if (sc) $("#sn").scrollIntoView({ behavior: "smooth", block: "start" }) }
    function tags() { $("#chips").innerHTML = skills.map((s, i) => `<span class="chip">${s}<button type="button" data-i="${i}" aria-label="Remove ${s}">×</button></span>`).join(""); $("#skn").textContent = skills.length + " of 10 selected"; live() }
    function addSkill(v) { v = v.trim(); if (!v || skills.length >= 10 || skills.some(s => s.toLowerCase() == v.toLowerCase())) return; skills.push(v); $("#ps").value = ""; tags() }
    function live() { $("#vn").textContent = $("#pn").value || "Your name"; $("#vd").textContent = $("#pg").value || "Your programme"; $("#vu").textContent = $("#pu").value || "Your university"; $("#vk").innerHTML = skills.map(s => `<span class="tag">${s}</span>`).join("") || '<span class="mute">Skills appear here</span>'; $("#vr").textContent = $("#pr").value || "Role you are looking for"; $("#ac").textContent = $("#pa").value.length + " / 1,000" }
    $("#next").onclick = () => {
        if (!validate(cur)) return; if (cur < 3) { show(cur + 1, 1); return }
        
        // Submit to Formspree
        const form = $("#pf2");
        const formData = new FormData(form);
        
        // Add skills as a comma-separated list
        formData.append("skills", skills.join(", "));
        
        // Add radio button value
        const lookingFor = form.querySelector('input[name="pty"]:checked');
        if (lookingFor) {
            formData.set("pty", lookingFor.value);
        }
        
        // Get user data for redirect
        const userName = $("#pn").value.trim();
        const userEmail = $("#pe").value.trim();
        
        // Submit via fetch
        const btn = $("#next");
        const oldText = btn.textContent;
        btn.disabled = true;
        btn.textContent = "Submitting...";
        
        fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            if (response.ok) {
                try { 
                    localStorage.setItem("gs_profile", JSON.stringify({ name: userName, skills })); 
                    localStorage.removeItem("gs_draft") 
                } catch (e) { }
                
                // Redirect to custom success page
                const params = new URLSearchParams({
                    type: 'profile',
                    name: userName,
                    email: userEmail
                });
                window.location.href = `success.html?${params.toString()}`;
            } else {
                throw new Error("Submission failed");
            }
        }).catch(error => {
            alert("There was an error submitting your profile. Please try again.");
            btn.disabled = false;
            btn.textContent = oldText;
        });
    };
    $("#back").onclick = () => show(cur - 1, 1);
    $("#addsk").onclick = () => addSkill($("#ps").value);
    $("#ps").addEventListener("keydown", e => { if (e.key == "Enter") { e.preventDefault(); addSkill($("#ps").value) } });
    $$(".sugg button").forEach(b => b.onclick = () => addSkill(b.textContent));
    $("#chips").onclick = e => { const b = e.target.closest("button"); if (b) { skills.splice(+b.dataset.i, 1); tags() } };
    $$("input,select,textarea").forEach(el => el.addEventListener("input", live));
    $("#draft").onclick = () => { const d = { s: skills, v: {} }; $$("#pf2 [id]").forEach(el => { if (el.type != "file" && el.type != "checkbox" && el.id != "ps") d.v[el.id] = el.value }); try { localStorage.setItem("gs_draft", JSON.stringify(d)) } catch (e) { } $("#dmsg").textContent = "Draft saved on this device."; setTimeout(() => $("#dmsg").textContent = "", 2500) };
    try { const d = JSON.parse(localStorage.getItem("gs_draft") || "null"); if (d) { skills = d.s || []; Object.entries(d.v).forEach(([k, v]) => { const el = $("#" + k); if (el) el.value = v }) } } catch (e) { }
    const dlg = $("#cvdlg");
    $("#pv2").onclick = () => { const f = $("#pf").files[0]; if (!f) { $("#cvbody").innerHTML = "<p>Choose a CV file first.</p>" } else if (!validate2(f)) { $("#cvbody").innerHTML = "<p>This file type or size is not allowed.</p>" } else if (/\.pdf$/i.test(f.name)) { url = URL.createObjectURL(f); $("#cvbody").innerHTML = `<iframe src="${url}" title="CV preview"></iframe>` } else { $("#cvbody").innerHTML = `<p><b>${f.name.replace(/[<>&]/g, "")}</b><br>${(f.size / 1048576).toFixed(2)} MB. Word files cannot be previewed in the browser, but they will be attached.</p>` } dlg.showModal() };
    const validate2 = f => /\.(pdf|docx?)$/i.test(f.name) && f.size <= 5242880;
    $("#cvx").onclick = () => dlg.close(); dlg.addEventListener("close", () => { if (url) { URL.revokeObjectURL(url); url = null } });
    $("#pf").addEventListener("change", () => { const f = $("#pf").files[0]; $("#cvn").textContent = f ? f.name + " (" + (f.size / 1048576).toFixed(2) + " MB)" : "No file chosen" });
    tags(); show(0);
})();