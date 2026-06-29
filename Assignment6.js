
// ===================== Q1. Find the Smaller Angle =====================
function Minimal_Angle(h, m) {
    let hourAngle = (h % 12) * 30 + m * 0.5;
    let minuteAngle = m * 6;

    let angle = Math.abs(hourAngle - minuteAngle);

    if (angle > 180) {
        angle = 360 - angle;
    }

    return angle;
}

// ===================== Q2. Check whether the year is Leap Year or not =====================
function Check_Leap(N) {
    if ((N % 400 === 0) || (N % 4 === 0 && N % 100 !== 0)) {
        return "Leap Year";
    } else {
        return "Non Leap Year";
    }
}

// ===================== Q3. Perfect Number Check =====================
function Perfect_Check(N) {
    if (N === 1) {
        return "YES";
    }

    let sum = 1;

    for (let i = 2; i <= Math.sqrt(N); i++) {
        if (N % i === 0) {
            sum += i;

            if (i !== N / i) {
                sum += N / i;
            }
        }
    }

    if (sum === N) {
        return "YES";
    } else {
        return "NO";
    }
}

// ===================== Q4. Reverse a Number =====================
function Reverse_Number(N) {
    let rev = 0;

    while (N > 0) {
        let digit = N % 10;
        rev = rev * 10 + digit;
        N = Math.floor(N / 10);
    }

    return rev;
}

// ===================== Q5. Substring Check =====================
function Substring_Check(S1, S2) {
    if (S2.includes(S1)) {
        return "YES";
    } else {
        return "NO";
    }
}

