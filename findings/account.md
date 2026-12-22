# Account

The seller's account surfaces: the account menu in the site nav, the profile
page ("Profiilin muokkaus", `/user/edit`), and logging in (`/login`, password
reset).

### ACC-01 · Saving the profile gives no sign that it worked
- **Status:** Open · **Type:** UX · **Severity:** Medium
- **Where:** Profile page, "Päivitä" under the contact details, and the password form's "Tallenna" / "Päivitä"
- **Found:** 2026-11-11, transcribing the profile page into the prototype
- **Evidence:** Both components toast `data.message` on success. `PATCH /user` answers with an empty array, so `useToastr(undefined)` shows nothing. The password endpoints answer with Fortify's default response, an empty body (Fortify's source, not in the dump), so the toast is skipped. The button is disabled only while the request runs; nothing else changes and the password fields keep what was typed. Since the 2026-12-03 snapshot one save is the exception: when "Päivitä" asks for a new email address, `PATCH /user` answers with `message`, `email` and `pending_email`, so that save toasts "Lähetimme vahvistuslinkin osoitteeseen … Sähköpostiosoitteesi vaihtuu, kun vahvistat uuden osoitteen." (`app.profile.email_change_pending`). Every other details save still answers `[]` and shows nothing, and so does the password form.
- **Last checked:** prod snapshot 2026-12-21, narrowed: an email change now confirms itself; name, phone, terms and password saves still show nothing
- **Next step:** A success toast on the other details saves and on the password form, and clear the password fields after a save.
- **Touches:** the planned profile page changes

### ACC-02 · Profile details errors never appear on the fields
- **Status:** Fixed (prod snapshot 2026-12-18) · **Type:** UX · **Severity:** Medium
- **Where:** Profile page, contact details, any failed "Päivitä"
- **Found:** 2026-11-11, transcribing the profile page
- **Evidence:** `UserDetails.vue`'s `getErrors` reads `props.errors`, a prop the component does not declare and nobody passes; the server's errors go to a local `errors` ref nothing reads. Only the summary toast shows ("Kenttä Etu- ja sukunimi on pakollinen. (ja 1 muuta virhettä)"), and no field turns red. The password form below does it right.
- **Last checked:** prod snapshot 2026-12-18, fixed: `getErrors` reads the local `errors` ref, so each field shows its messages under it beside the toast (the terms checkbox beside its text, inside the label's row)
- **Next step:** Read the local `errors` ref in `getErrors`, as `UpdatePassword.vue` does.
- **Touches:** the planned profile page changes

### ACC-03 · Emptying the phone number saves silently and keeps the old one
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** Profile page, Puhelinnumero emptied, then "Päivitä"
- **Found:** 2026-11-11, transcribing the profile page
- **Evidence:** `UpdateUserFormRequest::prepareForValidation` swaps an empty `telephone` for the saved one. The save succeeds, the field stays empty until the page is reloaded, and then the old number is back.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Decide whether the phone is required here; if it is, say so on the field.
- **Touches:** the planned profile page changes

### ACC-04 · After adding a password the page still offers to add one
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** Profile page, "Lisää salasana" section, after a successful "Tallenna"
- **Found:** 2026-11-11, transcribing the profile page
- **Evidence:** `UpdatePassword.vue` does not refresh `hasPassword` after a save, so the heading, the fields and the button stay in the add state until a reload refetches the user with `passwordDetails`.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Set `hasPassword` on success, together with ACC-01.
- **Touches:** the planned profile page changes

### ACC-05 · An unsaved invalid email blocks the password form without a message
- **Status:** Open · **Type:** Defect · **Severity:** Low
- **Where:** Profile page, the email field edited to something invalid and not saved, then the password form submitted
- **Found:** 2026-11-11, transcribing the profile page
- **Evidence:** The password form's hidden `type="email"` username input is bound to the same user object as the email field. The browser's own validation refuses to submit a form with an invalid control, and as the control is hidden it shows nothing; the button simply does nothing.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Bind the hidden input to the saved email, or make it `type="text"`.
- **Touches:** the planned profile page changes

### ACC-06 · A password error names its field in English
- **Status:** Open · **Type:** Copy · **Severity:** Medium
- **Where:** Profile page, password form errors (toast and under the fields)
- **Found:** 2026-11-11, transcribing the profile page
- **Evidence:** An empty current password gives "Kenttä current password vaaditaan." (no Finnish attribute name for `current_password` in `validation.php`). The other half of this entry is fixed: since the 2026-12-18 snapshot a short password gives "Salasanan tulee olla vähintään 12 merkkiä." (`validation.custom.password.min`), where it gave the machine-translated "Salasana: n on oltava vähintään 8 merkkiä.".
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Add `current_password` to the attributes.
- **Touches:** the planned profile page changes

### ACC-07 · "Omat tarjouspyynnöt" uses a term the C2B terminology rules out
- **Status:** Open · **Type:** Copy · **Severity:** Low
- **Where:** Account menu, first item (desktop popover and phone drawer)
- **Found:** 2026-11-11, building the account menu
- **Evidence:** `app.menu.offers` is "Omat tarjouspyynnöt". The C2B terminology table names the seller's car "Myynti-ilmoitus" and rules out "Tarjouspyyntö". Prod keeps its own terms until the team changes them widely, so the prototype shows prod's word.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Include it when the team next changes the C2B terms in prod.
- **Touches:** terminology alignment

### ACC-08 · The name changes in the nav while it is typed, before any save
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** Profile page, Koko nimi field; the nav's first name and the name above the heading
- **Found:** 2026-11-11, transcribing the profile page
- **Evidence:** The fields are bound straight to the user store's object, so every keystroke renames the user in the header and the nav. An edit left unsaved stays in the nav while the seller moves around the app, until a reload.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Edit a copy of the user and write it back on a successful save.
- **Touches:** the planned profile page changes

### ACC-09 · The login code page asks about a link
- **Status:** Open · **Type:** Copy · **Severity:** Low
- **Where:** Login, the code step: "Etkö saanut linkkiä? Tarkista sähköpostiosoitteesi tai lähetä linkki uudelleen."
- **Found:** 2026-11-12, transcribing the login page
- **Evidence:** `auth.email_login.not_received` and `.resend` still say "linkki", from when the email carried a login link. The email now carries a 6-digit code and no link, and the step's own description says "kirjautumiskoodin".
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** "Etkö saanut koodia? … lähetä koodi uudelleen", or similar.
- **Touches:** login

### ACC-10 · The login page's text actions cannot be reached by keyboard
- **Status:** Open · **Type:** Accessibility · **Severity:** Low
- **Where:** Login: "Vaihda sähköposti.", "lähetä linkki uudelleen." and "tästä." (to the forgotten-password step)
- **Found:** 2026-11-12, transcribing the login page
- **Evidence:** All three are `<span>`s with a click handler (`EmailLogin.vue`, `LoginCodeChallenge.vue`, `PasswordLogin.vue`): no focus, no role, so a keyboard or screen reader user cannot change the address, ask for a new code or reach the password reset.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** Make them buttons styled as links.
- **Touches:** login

### ACC-11 · A throttled password login gives no feedback
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** Login, password step, after five tries within a minute
- **Found:** 2026-11-12, transcribing the login page
- **Evidence:** The login route answers 429 with no `errors`, and `PasswordLogin.vue` only reacts when `errors` exists, so the button simply does nothing. The code step handles 429 and says "Liian monta yritystä. Kokeile hetken päästä uudestaan."
- **Last checked:** prod snapshot 2026-12-21, still present. The two-factor step now shows "Liian monta yritystä. Kokeile myöhemmin uudestaan." (`auth.2fa.too_many_attempts`) when throttled; the password step still shows nothing, so the same handling could be reused there
- **Next step:** Handle 429 the way the code step does.
- **Touches:** login

### ACC-12 · Two login strings miss punctuation
- **Status:** Open · **Type:** Copy · **Severity:** Low
- **Where:** Login: "Jos unohdit salasanasi voit vaihtaa sen tästä." and the forgotten-password heading "Unohditko salasanasi"
- **Found:** 2026-11-12, transcribing the login page
- **Evidence:** `app.misc.forgot_password` needs a comma after the `jos` clause; `form.forgot_password.pretitle` is a question without a question mark.
- **Last checked:** prod snapshot 2026-12-21, still present
- **Next step:** "Jos unohdit salasanasi, voit vaihtaa sen tästä." and "Unohditko salasanasi?"
- **Touches:** login

### ACC-13 · An email change over the limit does nothing and says nothing
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** Profile page, "Päivitä" with a new email address, the fourth time within a minute or the eleventh within a day
- **Found:** 2026-12-07, matching the profile page to prod snapshot 2026-12-03
- **Evidence:** `PATCH /user` runs the `email-change` rate limiter (`FortifyServiceProvider`): three changes a minute and ten a day per account, counting every save whose email differs from the one in use, refused ones too. Past it the route answers 429 with no `errors`, and `UserDetails.vue`'s `handleResponseError` only reacts to `errors`, so the button stops loading and nothing appears. The name and phone in the same save are not saved either. Same pattern as ACC-11.
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Show a "too many attempts" message on 429, as the login code step does.
- **Touches:** the planned profile page changes, Klaviyo consent

### ACC-14 · An outdated email-change link opens the generic error page
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** The "Vahvista uusi sähköpostiosoitteesi" email's button, when the link has expired (60 minutes), was already used, or was replaced by a later change
- **Found:** 2026-12-07, matching the profile page to prod snapshot 2026-12-03
- **Evidence:** The route is `signed` and `VerifyUserEmailRequest` only accepts the address still waiting, so every other case answers 403 and shows the site's generic error page: "Virheilmoitus 403", "Jokin meni vikaan!", "Kokeile myöhemmin uudelleen tai ole yhteydessä asiakaspalveluun." and "Jätä tarjouspyyntö" / "Palaa etusivulle". Nothing says the address did not change or what to do. Separately, when another account took the address after the link was sent, `ConfirmEmailChange` drops the change and the profile page opens with nothing said.
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Design's proposal is the refused-link page's login version with its own first lines (`design-specs/refused-link.html`); a line on the profile page would cover the taken address.
- **Touches:** Klaviyo consent, refused-link page

### ACC-15 · A login code that stopped working looks like a wrong code
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** Login, the code step, after five tries with one code
- **Found:** 2026-12-18, matching the login page to prod snapshot 2026-12-18
- **Evidence:** Each emailed code now takes five checks (`EmailLoginCode::MAX_ATTEMPTS`); from the sixth, even the right code gets the same "Kirjautuminen epäonnistui." as a wrong one, until a new code is sent. Nothing on the step says the code no longer works or that a new one is needed, so a seller who mistyped a few times can type the right code and still fail.
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Say that the code no longer works and offer to send a new one, next to "Etkö saanut linkkiä?" (ACC-09).
- **Touches:** login

### ACC-16 · The terms error sits beside the text in a narrow column
- **Status:** Open · **Type:** UX · **Severity:** Low
- **Where:** Profile page, the terms checkbox, "Päivitä" with new terms left unticked
- **Found:** 2026-12-18, matching the profile page to prod snapshot 2026-12-18
- **Evidence:** Now that the details show their errors (ACC-02), `CheckBox.vue` draws its message inside the label's flex row, after the text, so "Kenttä Käyttöehdot tulee hyväksyä." wraps into a column of three or four short lines to the right of the terms text instead of under it.
- **Last checked:** prod snapshot 2026-12-21, present
- **Next step:** Put the message under the row, as `Input.vue` does.
- **Touches:** the planned profile page changes
