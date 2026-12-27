import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './supabase-config.js';
const $ = id => document.getElementById(id);
const status = message => { $('authstatus').textContent = message; };
const ready = /^https:\/\/[^/]+\.supabase\.co$/.test(SUPABASE_URL) && SUPABASE_PUBLISHABLE_KEY.startsWith('sb_publishable_');
if (!ready) {
  status('Setup needed: configure supabase-config.js before publishing this update.');
  $('loginform').hidden = true;
  $('resetrequest').hidden = true;
} else {
  const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  let appLoaded = false;
  const show = async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    const signedIn = Boolean(user) && !error;
    $('authgate').hidden = signedIn;
    $('privateapp').hidden = !signedIn;
    if (signedIn && !appLoaded) {
      appLoaded = true;
      const script = document.createElement('script');
      script.src = 'app.js';
      script.onerror = () => { status('Could not load dashboard.'); $('authgate').hidden = false; $('privateapp').hidden = true; };
      document.body.append(script);
    }
    if (!signedIn) status('Sign in with your confirmed email account.');
  };
  $('loginform').addEventListener('submit', async e => {
    e.preventDefault();
    status('Signing in…');
    const { error } = await supabase.auth.signInWithPassword({email:$('loginemail').value.trim(),password:$('loginpassword').value});
    if(error) status(error.message); else await show();
  });
  $('resetrequest').addEventListener('click', async () => {
    const email = $('loginemail').value.trim();
    if (!email || !$('loginemail').checkValidity()) {status('Enter your email address first.');return;}
    const { error } = await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
    status(error ? error.message : 'If the account is eligible, a password setup email has been sent.');
  });
  $('newpasswordform').addEventListener('submit', async e => {
    e.preventDefault();
    const password = $('newpassword').value;
    if(password.length<12){status('Use at least 12 characters.');return;}
    const {error} = await supabase.auth.updateUser({password});
    if(error){status(error.message);return;}
    $('newpasswordform').hidden=true;
    status('Password saved.');
    await show();
  });
  $('logout').addEventListener('click', async()=>{await supabase.auth.signOut();location.reload();});
  supabase.auth.onAuthStateChange((event)=>{
    if(event==='PASSWORD_RECOVERY'){
      $('authgate').hidden=false;
      $('privateapp').hidden=true;
      $('loginform').hidden=true;
      $('newpasswordform').hidden=false;
      status('Set your new password.');
    } else if(event==='SIGNED_OUT') { $('authgate').hidden=false; $('privateapp').hidden=true; }
  });
  await show();
}
