const el = id => document.getElementById(id);
const say = text => { el('authstatus').textContent = text; };
window.addEventListener('error', e => say('Login script error: ' + e.message));
window.addEventListener('unhandledrejection', e => say('Connection error: ' + (e.reason?.message || String(e.reason))));
(async () => {
  try {
    say('Loading connection settings…');
    const config = await import('./supabase-config.js');
    const url = config.SUPABASE_URL?.trim();
    const key = config.SUPABASE_PUBLISHABLE_KEY?.trim();
    if (!/^https:\/\/[^/]+\.supabase\.co\/?$/.test(url || '') || !key?.startsWith('sb_publishable_')) {
      throw new Error('Check the Project URL and Publishable key in supabase-config.js');
    }
    say('Loading Supabase library…');
    const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
    const client = createClient(url, key, {auth:{experimental:{passkey:true}}});
    let loaded = false;
    async function showDashboard() {
      const { data, error } = await client.auth.getUser();
      if (error && error.name !== 'AuthSessionMissingError') throw error;
      const signedIn = !!data?.user;
      el('authgate').hidden = signedIn;
      el('privateapp').hidden = !signedIn;
      if (signedIn && !loaded) {
        loaded = true;
        const script = document.createElement('script');
        script.src = './app.js';
        script.onerror = () => {el('authgate').hidden = false;el('privateapp').hidden = true;say('Dashboard script could not load.');};
        document.body.appendChild(script);
      }
      if (!signedIn) say('Ready. Sign in with your confirmed email.');
    }
    el('loginform').addEventListener('submit', async e => {
      e.preventDefault(); say('Signing in…');
      try {
        const { error } = await client.auth.signInWithPassword({email:el('loginemail').value.trim(), password:el('loginpassword').value});
        if(error) throw error;
        await showDashboard();
      } catch(err) {say('Sign-in failed: ' + err.message);}
    });
      // Passkeys use the platform's secure biometric/PIN prompt, not raw Face ID data.
      const passkeyReady = () => !!window.PublicKeyCredential && window.isSecureContext;
      el('passkeysignin').addEventListener('click', async () => {
        if (!passkeyReady()) { say('Passkeys require a supported browser on HTTPS.'); return; }
        const button = el('passkeysignin'); button.disabled = true;
        try {
          say('Waiting for passkey verification…');
          const { error } = await client.auth.signInWithPasskey();
          if (error) throw error;
          await showDashboard();
        } catch (err) { say('Passkey sign-in failed: ' + (err.message || String(err))); }
        finally { button.disabled = false; }
      });
      el('passkeyregister').addEventListener('click', async () => {
        const button = el('passkeyregister');
        const status = el('passkeystatus');
        if (!passkeyReady()) { status.textContent = 'Use Safari on a supported iPhone over HTTPS.'; return; }
        button.disabled = true;
        try {
          const { data: userResult, error: userError } = await client.auth.getUser();
          if (userError || !userResult.user) throw new Error('Sign in with your password first.');
          status.textContent = 'Follow the Face ID / passkey prompt…';
          const { error } = await client.auth.registerPasskey();
          if (error) throw error;
          status.textContent = 'Passkey registered. You can use it at your next sign-in.';
        } catch (err) { status.textContent = 'Registration failed: ' + (err.message || String(err)); }
        finally { button.disabled = false; }
      });
    el('resetrequest').addEventListener('click', async () => {
      const email = el('loginemail').value.trim();
      if(!el('loginemail').checkValidity() || !email) {say('Enter a valid email first.');return;}
      try {
        const {error} = await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
        if(error) throw error;
        say('If eligible, a password recovery email has been sent.');
      } catch(err) {say('Password recovery error: '+err.message);}
    });
    el('newpasswordform').addEventListener('submit', async e => {
      e.preventDefault();
      const password = el('newpassword').value;
      if(password.length < 12) {say('Use at least 12 characters.');return;}
      try {
        const {error} = await client.auth.updateUser({password});
        if(error) throw error;
        el('newpasswordform').hidden = true;
        el('loginform').hidden = false;
        say('Password updated. Sign in with your new password.');
      } catch(err) {say('Password update error: '+err.message);}
    });
    el('logout').addEventListener('click', async () => {await client.auth.signOut();location.reload();});
    client.auth.onAuthStateChange(event => {
      if(event === 'PASSWORD_RECOVERY') {
        el('authgate').hidden = false;
        el('privateapp').hidden = true;
        el('loginform').hidden = true;
        el('newpasswordform').hidden = false;
        say('Choose your new password.');
      }
    });
    say('Checking account…');
    await showDashboard();
  } catch(err) {
    say('Connection problem: ' + (err?.message || String(err)));
  }
})();
