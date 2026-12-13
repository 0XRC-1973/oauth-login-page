import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
    getAuth,
    GoogleAuthProvider,
    GithubAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAEW--qfA34gBvJ8j58_uijaYUNIZm_smA",
    authDomain: "workspace-auth-1a087.firebaseapp.com",
    projectId: "workspace-auth-1a087",
    storageBucket: "workspace-auth-1a087.firebasestorage.app",
    messagingSenderId: "213222991984",
    appId: "1:213222991984:web:0978ab82de03f04bf22cb5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const $ = (id) => document.getElementById(id);
const card = $('authcard');
const hero = $('cardHero');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let view = 'signin';

const EYE_OPEN = '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>';
const EYE_OFF = '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>';

const setErr = (f, m, i, t) => {
    $(f).classList.toggle('is-invalid', Boolean(t));
    $(m).textContent = t;
    $(i).setAttribute('aria-invalid', String(Boolean(t)));
};

const showStatus = (msg, isError = false) => {
    const el = $('statusMsg');
    el.textContent = msg;
    el.style.color = isError ? 'var(--error)' : 'var(--accent)';
    el.style.background = isError ? 'rgba(185, 56, 44, 0.08)' : 'rgba(31, 78, 61, 0.08)';
    el.style.borderColor = isError ? 'rgba(185, 56, 44, 0.2)' : 'rgba(31, 78, 61, 0.16)';
    el.hidden = false;
};

const friendlyError = (code) => {
    const map = {
        'auth/invalid-credential': 'Wrong email or password.',
        'auth/email-already-in-use': 'This email is already registered.',
        'auth/popup-closed-by-user': 'Login popup was closed.',
        'auth/account-exists-with-different-credential': 'Account already exists with another provider.',
        'auth/weak-password': 'Password should be at least 6 characters.'
    };
    return map[code] || `Error: ${code || 'Authentication failed.'}`;
};

const updateStrength = (val) => {
    let score = 0;
    if (val.length >= 6) score++;
    if (val.length >= 10) score++;
    if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    const labels = ['Use 6+ characters', 'Weak', 'Fair', 'Good', 'Strong'];
    $('strengthBars').dataset.level = val ? String(Math.max(1, score)) : '0';
    $('strengthLabel').textContent = val ? labels[Math.max(1, score)] : labels[0];
};

const triggerHeroAnim = () => {
    const copy = $('heroCopy');
    copy.classList.remove('animate');
    void copy.offsetWidth;
    copy.classList.add('animate');
};

const setView = (next, focusFirst = false) => {
    if (next === view && !focusFirst) return;
    view = next;
    card.dataset.view = next;
    const isIn = next === 'signin';

    $('tabSignin').setAttribute('aria-selected', String(isIn));
    $('tabSignup').setAttribute('aria-selected', String(!isIn));
    $('tabSignin').tabIndex = isIn ? 0 : -1;
    $('tabSignup').tabIndex = isIn ? -1 : 0;

    $('nameField').hidden = isIn;
    $('pwStrength').hidden = isIn;
    $('signinExtras').hidden = !isIn;
    $('statusMsg').hidden = true;

    $('heroBadgeText').textContent = isIn ? 'Secure Session' : 'Instant Setup';
    $('heroTitle').innerHTML = isIn ? 'Welcome<br /><em>back</em>' : 'Begin your<br /><em>workspace</em>';
    $('heroDesc').textContent = isIn
        ? 'Enter your credentials to resume your workspace where you left off.'
        : 'Set up your personal account in moments—encrypted and synced across devices.';
    triggerHeroAnim();

    $('switchLabel').textContent = isIn ? 'New here?' : 'Already have an account?';
    $('switchBtn').textContent = isIn ? 'Create an account' : 'Sign In';
    $('submitText').textContent = isIn ? 'Sign In' : 'Create Account';

    $('passInput').autocomplete = isIn ? 'current-password' : 'new-password';
    $('passInput').placeholder = isIn ? 'Enter your password' : 'At least 6 characters';
    $('passInput').type = 'password';
    $('eyeIcon').innerHTML = EYE_OPEN;
    $('eyeBtn').setAttribute('aria-pressed', 'false');

    setErr('nameField', 'nameMsg', 'nameInput', '');
    setErr('emailField', 'emailMsg', 'emailInput', '');
    setErr('passField', 'passMsg', 'passInput', '');
    updateStrength($('passInput').value);

    if (focusFirst) $(isIn ? 'emailInput' : 'nameInput').focus();
};

hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    hero.style.setProperty('--my', `${e.clientY - rect.top}px`);
});

card.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;

    if (b.id === 'tabSignin') setView('signin');
    else if (b.id === 'tabSignup') setView('signup');
    else if (b.id === 'switchBtn') setView(view === 'signin' ? 'signup' : 'signin', true);
    else if (b.id === 'eyeBtn') {
        const show = $('passInput').type === 'password';
        $('passInput').type = show ? 'text' : 'password';
        $('eyeIcon').innerHTML = show ? EYE_OFF : EYE_OPEN;
        b.setAttribute('aria-pressed', String(show));
        b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    } else if (b.id === 'forgotBtn') {
        const email = $('emailInput').value.trim();
        if (!EMAIL_RE.test(email)) {
            return showStatus('Enter your email above to receive a reset link.', true);
        }
        try {
            await sendPasswordResetEmail(auth, email);
            showStatus(`Password reset link sent to ${email}`);
        } catch (err) {
            showStatus(friendlyError(err.code), true);
        }
    } else if (b.dataset.provider) {
        const providerName = b.dataset.provider;
        const provider = providerName === 'Google' ? googleProvider : githubProvider;
        b.disabled = true;
        showStatus(`Opening ${providerName} sign-in...`);

        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            showStatus(`Signed in as ${user.displayName || user.email}`);
        } catch (err) {
            showStatus(friendlyError(err.code), true);
        } finally {
            b.disabled = false;
        }
    }
});

[
    ['nameInput', 'nameField', 'nameMsg'],
    ['emailInput', 'emailField', 'emailMsg'],
    ['passInput', 'passField', 'passMsg']
].forEach(([i, f, m]) => {
    $(i).addEventListener('input', () => {
        setErr(f, m, i, '');
        if (i === 'passInput' && view === 'signup') {
            updateStrength($(i).value);
        }
    });
});

$('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const isIn = view === 'signin';
    const name = $('nameInput').value.trim();
    const email = $('emailInput').value.trim();
    const pass = $('passInput').value;

    const okName = isIn || name.length >= 2;
    const okEmail = EMAIL_RE.test(email);
    const okPass = pass.length >= 6;

    setErr('nameField', 'nameMsg', 'nameInput', okName ? '' : 'At least 2 characters');
    setErr('emailField', 'emailMsg', 'emailInput', okEmail ? '' : 'Enter a valid email');
    setErr('passField', 'passMsg', 'passInput', okPass ? '' : 'At least 6 characters');

    if (!okName || !okEmail || !okPass) {
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        if (!okName) return $('nameInput').focus();
        if (!okEmail) return $('emailInput').focus();
        return $('passInput').focus();
    }

    const btn = $('submitBtn');
    btn.disabled = true;
    btn.classList.add('is-loading');
    $('submitText').textContent = isIn ? 'Signing in...' : 'Creating account...';

    try {
        if (isIn) {
            const res = await signInWithEmailAndPassword(auth, email, pass);
            showStatus(`Welcome back, ${res.user.displayName || res.user.email}`);
        } else {
            const res = await createUserWithEmailAndPassword(auth, email, pass);
            await updateProfile(res.user, { displayName: name });
            showStatus(`Workspace ready for ${name}`);
        }
        $('authForm').reset();
        updateStrength('');
    } catch (err) {
        showStatus(friendlyError(err.code), true);
    } finally {
        btn.disabled = false;
        btn.classList.remove('is-loading');
        $('submitText').textContent = isIn ? 'Sign In' : 'Create Account';
    }
});