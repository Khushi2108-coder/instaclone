document.addEventListener("DOMContentLoaded", () => {

    // ================= SELECT ELEMENTS =================
    const signupForm = document.getElementById("signupForm");
    const month = document.getElementById("month");
    const day = document.getElementById("day");
    const year = document.getElementById("year");

    // ================= MONTH DROPDOWN =================
    const months = [
        "Month", "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    months.forEach((m, i) => {
        month.add(new Option(m, i === 0 ? "" : i));
    });

    // ================= YEAR DROPDOWN =================
    year.add(new Option("Year", ""));
    for (let i = 2026; i >= 1950; i--) {
        year.add(new Option(i, i));
    }

    // ================= DAY DROPDOWN =================
    function updateDays() {
        day.innerHTML = "<option value=''>Day</option>";

        let m = parseInt(month.value);
        let y = parseInt(year.value);
        let days = 31;

        if (!m) return;

        if (m === 2) {
            if (!y) {
                days = 28;
            } else {
                days = (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)) ? 29 : 28;
            }
        }
        else if ([4, 6, 9, 11].includes(m)) {
            days = 30;
        }

        for (let i = 1; i <= days; i++) {
            day.add(new Option(i, i));
        }
    }

    month.addEventListener("change", updateDays);
    year.addEventListener("change", updateDays);

    // ================= SIGNUP FORM =================
    signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const emailOrMobile = document.getElementById("emailOrMobile").value.trim();
        const password = document.getElementById("password").value.trim();
        const fullName = document.getElementById("fullName").value.trim();
        const username = document.getElementById("username").value.trim();

        const selectedMonth = month.value;
        const selectedDay = day.value;
        const selectedYear = year.value;

        // ================= EMPTY CHECK =================
        if (!emailOrMobile || !password || !fullName || !username ||
            !selectedMonth || !selectedDay || !selectedYear) {
            alert("Please fill in all fields.");
            return;
        }

        // ================= EMAIL OR PHONE VALIDATION =================
        const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        const phonePattern = /^[0-9]{10}$/;

        if (!gmailPattern.test(emailOrMobile) && !phonePattern.test(emailOrMobile)) {
            alert("Enter a valid Gmail (@gmail.com) or 10-digit mobile number.");
            return;
        }

        // ================= PASSWORD VALIDATION =================
        const strongPassword =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        if (!strongPassword.test(password)) {
            alert("Password must be 8+ characters with uppercase, lowercase, number and special character.");
            return;
        }

        // ================= NAME VALIDATION =================
        const namePattern = /^[a-zA-Z ]+$/;

        if (fullName.length < 3 || !namePattern.test(fullName)) {
            alert("Full name must contain only letters and be at least 3 characters.");
            return;
        }

        // ================= USERNAME VALIDATION =================
        const usernamePattern = /^[a-zA-Z0-9._]{3,20}$/;

        if (!usernamePattern.test(username)) {
            alert("Username must be 3-20 characters (letters, numbers, . or _ only).");
            return;
        }

        // ================= AGE VALIDATION (13+) =================
        const today = new Date();
        const birthDate = new Date(selectedYear, selectedMonth - 1, selectedDay);

        let age = today.getFullYear() - birthDate.getFullYear();
        const mDiff = today.getMonth() - birthDate.getMonth();

        if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        if (age < 13) {
            alert("You must be at least 13 years old.");
            return;
        }
                try {
            const response = await fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    emailOrMobile,
                    password,
                    fullName,
                    username,
                    dateOfBirth: {
                        day: selectedDay,
                        month: selectedMonth,
                        year: selectedYear
                    },
                    age,
                    createdAt: new Date()
                })
            });

            const data = await response.json();

            console.log("Status:", response.status);
            console.log("Data from backend:", data);
            console.log("FULL RESPONSE:", data);
            if (data.success) {
    alert("Account created successfully!");

    setTimeout(() => {
        window.location.replace("login.html");
    }, 200);
}

        } catch (error) {
            console.error("Error:", error);
            alert("Server not responding.");
        }

        // ================= SEND TO BACKEND =================
        // try {
        //     const response = await fetch("http://localhost:5000/signup", {
        //         method: "POST",
        //         headers: {
        //             "Content-Type": "application/json"
        //         },
        //         body: JSON.stringify({
        //             emailOrMobile,
        //             password,
        //             fullName,
        //             username,
        //             dateOfBirth: {
        //                 day: selectedDay,
        //                 month: selectedMonth,
        //                 year: selectedYear
        //             },
        //             age,
        //             createdAt: new Date()
        //         })
        //     });

        //     const data = await response.json();

        //     if (data.success) {
        //         alert("Account created successfully!");
        //         window.location.href = "login.html";
        //     } else {
        //         alert(data.message || "Signup failed.");
        //     }
        // } catch (error) {
        //     console.error(error);
        //     alert("Server not responding.");
        // }
    });

});