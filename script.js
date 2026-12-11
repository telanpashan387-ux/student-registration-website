document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("studentRegistrationForm");
  const statusBox = document.getElementById("statusBox");

  const fields = {
    fullName: {
      el: document.getElementById("fullName"),
      errorEl: document.getElementById("fullNameError"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your full name.";
        if (val.trim().length < 2) return "Full name must be at least 2 characters.";
        return "";
      }
    },
    email: {
      el: document.getElementById("email"),
      errorEl: document.getElementById("emailError"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val.trim())) return "Please enter a valid email address.";
        return "";
      }
    },
    phone: {
      el: document.getElementById("phone"),
      errorEl: document.getElementById("phoneError"),
      validate: (val) => {
        const digitsOnly = val.replace(/\D/g, "");
        if (!digitsOnly) return "Please enter your 10-digit mobile number.";
        if (!/^[6-9]\d{9}$/.test(digitsOnly) && !/^\d{10}$/.test(digitsOnly)) {
          return "Please enter a valid 10-digit mobile number.";
        }
        return "";
      }
    },
    dob: {
      el: document.getElementById("dob"),
      errorEl: document.getElementById("dobError"),
      validate: (val) => {
        if (!val) return "Please select your date of birth.";
        const selectedDate = new Date(val + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate >= today) return "Date of birth must be in the past.";
        return "";
      }
    },
    gender: {
      el: document.getElementById("gender"),
      errorEl: document.getElementById("genderError"),
      validate: (val) => (!val ? "Please select a gender." : "")
    },
    course: {
      el: document.getElementById("course"),
      errorEl: document.getElementById("courseError"),
      validate: (val) => (!val ? "Please select a course." : "")
    },
    address: {
      el: document.getElementById("address"),
      errorEl: document.getElementById("addressError"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your address.";
        if (val.trim().length < 6) return "Please enter a complete address.";
        return "";
      }
    }
  };

  // Restrict phone input to digits only
  fields.phone.el.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
  });

  // Validate individual field on blur or change
  Object.values(fields).forEach(({ el, errorEl, validate }) => {
    const check = () => {
      const msg = validate(el.value);
      errorEl.textContent = msg;
      el.classList.toggle("invalid", Boolean(msg));
      return !msg;
    };
    el.addEventListener("blur", check);
    el.addEventListener("change", check);
    el.addEventListener("input", () => {
      if (el.classList.contains("invalid")) {
        check();
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    statusBox.className = "status-box";
    statusBox.innerHTML = "";

    let allValid = true;
    Object.values(fields).forEach(({ el, errorEl, validate }) => {
      const msg = validate(el.value);
      errorEl.textContent = msg;
      el.classList.toggle("invalid", Boolean(msg));
      if (msg) allValid = false;
    });

    if (!allValid) {
      const firstInvalid = form.querySelector(".invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const data = {
      fullName: fields.fullName.el.value.trim(),
      email: fields.email.el.value.trim(),
      phone: fields.phone.el.value.trim(),
      dob: fields.dob.el.value,
      gender: fields.gender.el.value,
      course: fields.course.el.value,
      address: fields.address.el.value.trim()
    };

    // Save locally to localStorage as a demo record
    const existing = JSON.parse(localStorage.getItem("studentRegistrations") || "[]");
    existing.push({ ...data, submittedAt: new Date().toISOString() });
    localStorage.setItem("studentRegistrations", JSON.stringify(existing));

    statusBox.className = "status-box success";
    statusBox.innerHTML = `
      <strong>Registration Submitted!</strong><br />
      Thank you, <strong>${escapeHtml(data.fullName)}</strong>. Your registration for
      <strong>${escapeHtml(data.course)}</strong> has been recorded locally.
    `;

    form.reset();
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});
