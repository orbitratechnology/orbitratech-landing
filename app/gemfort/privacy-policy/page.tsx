import type { Metadata } from 'next';
import Link from 'next/link';

import GemFortLegalPage, {
  LegalCallout,
  LegalList,
  LegalParagraph,
  LegalSection,
  LegalSubheading,
  LegalTable,
  type LegalNavItem,
} from '@/components/GemFortLegalPage';
import { CONTACT_EMAIL } from '@/lib/constants';
import { socialPreview } from '@/lib/page-metadata';

const description =
  'Privacy Policy for GemFort: what data GemFort collects, why, who sees it, where it is stored, how long it is kept, and your rights under the Sri Lanka Personal Data Protection Act.';

const TITLE = 'Privacy Policy | GemFort by Orbitra Tech';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description,
  // Legal pages have no markdown twin; the summary is the meta description.
  other: { 'ai-summary': description },
  alternates: {
    canonical: 'https://www.orbitratech.net/gemfort/privacy-policy',
  },
  ...socialPreview(TITLE, description, 'https://www.orbitratech.net/gemfort/privacy-policy'),
};

const navItems: LegalNavItem[] = [
  { id: 'who-we-are', text: '1. Who we are' },
  { id: 'what-gemfort-does', text: '2. What GemFort does' },
  { id: 'data-we-collect', text: '3. Personal data we collect' },
  { id: 'how-we-use-data', text: '4. How we use data' },
  { id: 'grounds-and-permissions', text: '5. Grounds and permissions' },
  { id: 'sharing', text: '6. When we share data' },
  { id: 'where-stored', text: '7. Where your data is stored' },
  { id: 'retention-and-deletion', text: '8. Retention and deletion' },
  { id: 'rights-and-choices', text: '9. Your rights and choices' },
  { id: 'security', text: '10. Security' },
  { id: 'children', text: '11. Children' },
  { id: 'third-party-services', text: '12. Third-party services' },
  { id: 'changes', text: '13. Changes' },
  { id: 'contact', text: '14. Contact' },
];

const linkClass =
  'font-semibold text-[var(--color-accent-strong)] underline underline-offset-4';
const cellHead = 'px-4 py-4 align-top font-semibold text-[var(--color-ink)]';
const cellBody = 'px-4 py-4 align-top text-[var(--color-ink-muted)]';

function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
      {CONTACT_EMAIL}
    </a>
  );
}

export default function GemFortPrivacyPolicy() {
  return (
    <GemFortLegalPage
      badge='GemFort legal'
      title='Privacy Policy'
      description='GemFort by Orbitra Tech. This policy explains what personal data GemFort collects, how it is used, when it is shared, where it is stored, how long it is kept, and the rights you have.'
      asideTitle='In this policy'
      navItems={navItems}>
      <LegalCallout>
        <p className='text-sm text-[var(--color-ink-muted)]'>
          Effective date: December 24, 2026
          <br />
          Last updated: December 24, 2026
        </p>
      </LegalCallout>

      <LegalSection id='who-we-are' title='1. Who we are'>
        <LegalParagraph>
          GemFort is operated by Orbitra Tech (Pvt) Ltd, of 198/3 Sheikh
          Jamaldeen Road, Beruwala, Sri Lanka (&quot;GemFort&quot;, &quot;we&quot;, &quot;us&quot;, or
          &quot;our&quot;). We provide a gem-trade directory and marketplace
          (&quot;GemNet&quot;) and a private business workspace (&quot;GemTrack&quot;) for
          traders, lapidaries, and related businesses.
        </LegalParagraph>
        <LegalParagraph>
          For the purposes of the Sri Lanka Personal Data Protection Act No. 9 of
          2022, as amended (the &quot;PDPA&quot;), Orbitra Tech (Pvt) Ltd is the
          controller of the personal data described in this policy. It decides
          why and how that data is processed.
        </LegalParagraph>
        <LegalParagraph>
          For privacy questions or requests, contact <Email /> (see section 9).
          This policy applies to the GemFort mobile apps, public GemFort links,
          and related services. It does not govern third-party sites or services
          that GemFort links to.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='what-gemfort-does' title='2. What GemFort does'>
        <LegalParagraph>Depending on your role and choices, GemFort lets you:</LegalParagraph>
        <LegalList>
          <li>browse public business profiles, gem listings, announcements, and external certificate-verification portals without an account;</li>
          <li>create a trader or lapidary account using email and password, Google, or Apple;</li>
          <li>apply for manual identity or business verification using identity and business documents;</li>
          <li>publish a business profile, contact channels, location, services, photos, and gem listings;</li>
          <li>connect your Google Business Profile to your GemFort business;</li>
          <li>manage private gem inventory, stones, costs, services, accounts payable and receivable, payments, cheques, bills, trips, receipts, and contacts;</li>
          <li>convert amounts between currencies using live exchange rates;</li>
          <li>create or respond to service requests, offers, custody (AP) records, sale or transfer workflows, fraud reports, and other marketplace interactions;</li>
          <li>receive in-app and push notifications, and add due dates to your device calendar; and</li>
          <li>search for flights and follow third-party booking links.</li>
        </LegalList>
        <LegalCallout>
          <p>
            <strong>GemFort is a record-keeping and marketplace tool, not a
            payment provider.</strong> GemFort does not hold, receive, transfer,
            or settle money for anyone. Amounts, payments, and cheques you record
            in GemTrack are your own records of dealings that happen outside
            GemFort.
          </p>
        </LegalCallout>
      </LegalSection>

      <LegalSection id='data-we-collect' title='3. Personal data we collect'>
        <LegalParagraph>
          We collect data you provide, data created by your use of GemFort, and
          data received from services you choose to connect.
        </LegalParagraph>

        <LegalSubheading>A. Account and authentication data</LegalSubheading>
        <LegalParagraph>
          This may include your name, email address, phone number if you add
          one, sign-in provider identifiers, role, verification status,
          preferred language and currency, account status, notification
          preferences, the version of the Terms and Privacy Policy you accepted,
          and account timestamps. Passwords are handled by Firebase
          Authentication and are not stored in GemFort&apos;s database.
        </LegalParagraph>
        <LegalParagraph>
          When you sign in with Google or Apple, we receive the account
          information that the provider makes available for sign-in and account
          setup, such as your name, email address, and profile photo. If you
          sign in with Google, we may suggest your Google name and photo as the
          starting name and logo for your business profile.
        </LegalParagraph>

        <LegalSubheading>B. Business and public-profile data</LegalSubheading>
        <LegalParagraph>
          If you create or manage a business profile, we may collect the
          business name, owner name, business type, registration or licence
          identifiers, NGJA-related information, year established, description,
          address, city, district, province, country, map coordinates, public
          contact channels, social links, services, specialisations, price
          ranges, logos, cover images, gallery images, verification badges, and
          profile and listing engagement counters.
        </LegalParagraph>
        <LegalParagraph>
          Verified active business profiles and public marketplace listings are
          visible to other users and to visitors without an account. The
          business directory shows only an approved set of public profile
          fields, maintained by our servers. Every field of an active public
          listing can be read by anyone. If you publish a phone number, WhatsApp
          number, email address, website, social link, address, or exact map
          pin, people outside GemFort may copy, index, share, or use it to
          contact you. Do not publish information that must stay confidential.
        </LegalParagraph>

        <LegalSubheading>C. Verification documents and fraud-prevention data</LegalSubheading>
        <LegalParagraph>When you apply for a verification badge, we collect:</LegalParagraph>
        <LegalList>
          <li>your National Identity Card (NIC) number and a photo of the front of your NIC or, if you don&apos;t have a Sri Lankan NIC, your passport number, the country that issued it, and a photo of its photo page;</li>
          <li>your date of birth, which the app works out from your NIC number, or which you enter from your passport;</li>
          <li>for a business badge, your business or company name, your Business Registration (BR) number and a photo of your BR certificate, and your Taxpayer Identification Number (TIN); and</li>
          <li>for a gem badge, your gem licence number and a photo of your gem licence.</li>
        </LegalList>
        <LegalParagraph>
          The app can read the NIC or BR number, or your passport details, from
          your photo to save you typing. This text recognition runs on your device; the photo is not
          sent anywhere for that step. For fraud handling we may also collect
          reports, explanations, evidence files, review decisions, and
          administrative audit records.
        </LegalParagraph>
        <LegalParagraph>
          <strong>Why.</strong> We use these documents to confirm that you are
          who you say you are and that your business and licence details are
          genuine, before we show a verification badge on your profile. We also
          use them to prevent fraud and impersonation, and to meet legal
          obligations.
        </LegalParagraph>
        <LegalParagraph>
          <strong>Who sees them.</strong> Verification documents and numbers are
          visible only to you and to GemFort&apos;s authorised reviewers, and
          every time a reviewer opens a document it is logged. They are never
          shown on your public profile or listings, and other users cannot read
          them.
        </LegalParagraph>
        <LegalParagraph>
          <strong>How long we keep them.</strong> We delete the document photos,
          your NIC or passport number, and the date of birth on your request{' '}
          <strong>90 days after we make a final decision</strong> (approval or
          rejection) on it. After that, we keep the decision record (what was
          decided, when, and by whom), the business registration, tax, and
          licence numbers that belong to your business, the country that issued
          your passport if you used one, and a{' '}
          <strong>keyed hash of your NIC number, or of your passport number and country</strong>.
          A keyed hash is a one-way code made from the number and a secret key.
          It cannot be turned back into the number, but it lets us detect when
          the same NIC or passport is used to verify another account. We keep it
          to stop one document from verifying many accounts.
        </LegalParagraph>

        <LegalSubheading>D. GemTrack workspace and transaction data</LegalSubheading>
        <LegalParagraph>
          GemTrack may contain highly confidential business records, including
          gem and AP-stone attributes, origin, mine, acquisition method and
          date, weights, colour, clarity, cut, shape, natural or treated status,
          current location and custody, costs, asking, minimum and sale prices,
          counterparties, profit information, private notes, tags, photos,
          service instructions, job records, bills, receivables, payables,
          payment records, cheque numbers and bank details, trip destinations
          and dates, cash or budget information, expenses, receipts, and related
          identifiers.
        </LegalParagraph>
        <LegalParagraph>
          These records are private to your workspace, except where you
          deliberately share a record with a counterparty or use a GemFort flow
          that gives another participant access. Counterparties may see the data
          needed for a shared AP, service, offer, or transaction record.
        </LegalParagraph>

        <LegalSubheading>E. Contacts</LegalSubheading>
        <LegalParagraph>
          If you allow contacts access, GemFort reads your device address book
          (names, company names, phone numbers, email addresses, contact photos,
          and device contact identifiers) on your device so you can pick
          contacts and see which ones match a GemFort business. The address book
          is not uploaded. Only the contacts you choose to add, and their
          photos, are stored in your GemTrack workspace, where they can be
          linked to a GemFort business.
        </LegalParagraph>
        <LegalParagraph>
          Only add contacts when you have the authority to do so. The people in
          your address book may not use GemFort and may not know that you stored
          their information. You are responsible for using contact information
          lawfully, fairly, and only for your business purposes.
        </LegalParagraph>

        <LegalSubheading>F. Photos, documents, and other files</LegalSubheading>
        <LegalParagraph>
          When you choose to upload media or documents, we store the selected
          file in Firebase Cloud Storage. This can include gem photos, business
          logos and gallery images, verification documents, cheque images, trip
          or expense receipts, contact photos, and other files supported by the
          relevant feature. The camera is used only when you choose to take a
          photo or scan a document.
        </LegalParagraph>

        <LegalSubheading>G. Location</LegalSubheading>
        <LegalParagraph>
          GemFort asks for your location only while you are using the app and
          only when you choose a location feature. It can read a one-time device
          location, turn it into a place name using your phone&apos;s built-in
          geocoding service, and save the coordinates and place details to a
          business profile. A business map pin can be shown publicly and can
          open Apple Maps or Google Maps. GemFort does not track your location
          in the background. The location picker shows map tiles loaded from an
          OpenStreetMap tile server (see section 6).
        </LegalParagraph>

        <LegalSubheading>H. Notifications, calendar, and device data</LegalSubheading>
        <LegalParagraph>
          If you enable notifications, GemFort stores a push-token identifier
          and your notification preferences, and may send notifications
          containing titles, messages, actor names or photos, image URLs, and
          references to a listing, request, service, offer, verification,
          report, payment, cheque, or other event. Push delivery uses Firebase
          Cloud Messaging and Apple or Google platform services.
        </LegalParagraph>
        <LegalParagraph>
          If you turn on calendar sync, GemFort adds trip dates, cheque maturity
          dates, bill due dates, AP return and payment due dates, and service
          return dates to your device calendar (and, on iOS, your reminders).
          These entries stay on your device and in any calendar account your
          device syncs with.
        </LegalParagraph>
        <LegalParagraph>
          The app also uses security and operational data such as
          authentication tokens, App Check signals, request identifiers,
          timestamps, device and app information, and service logs. Firebase and
          Google Cloud may process technical information such as IP addresses
          and user-agent data to operate and protect their services.
        </LegalParagraph>

        <LegalSubheading>I. Crash reports</LegalSubheading>
        <LegalParagraph>
          Release versions of the app use Firebase Crashlytics to report crashes
          and some errors that the app catches. A crash report can include:
        </LegalParagraph>
        <LegalList>
          <li>the error, its message, and a stack trace;</li>
          <li>your device model, operating-system version, app version, and free memory and disk space;</li>
          <li>a Crashlytics installation identifier;</li>
          <li>your GemFort account ID, so we can link reports from the same account; it is cleared when you sign out;</li>
          <li>which app build and app update was running; and</li>
          <li>the list of screens you visited before the crash, recorded as screen types (for example &quot;listing&quot;) without the IDs of the records you viewed.</li>
        </LegalList>
        <LegalParagraph>
          We use crash reports only to find and fix bugs and keep the app
          stable. Crash reports do not include your workspace records,
          documents, or contacts on purpose, but an error message can contain
          text from the screen where the error happened. The app does not
          currently offer a switch to turn crash reporting off.
        </LegalParagraph>

        <LegalSubheading>J. Google Business Profile</LegalSubheading>
        <LegalParagraph>
          If you connect your Google Business Profile, you sign in with the
          Google account that manages it and allow GemFort to manage that
          profile. We store the Google account email you connected; an
          encrypted refresh token, which lets GemFort act on your behalf
          (encrypted with AES-256-GCM and kept where no app user can read it);
          and which Google location is linked to which GemFort business.
        </LegalParagraph>
        <LegalParagraph>
          Reviews, replies, posts, and performance figures are fetched from
          Google live when you open those screens; we do not store them. If you
          choose to show your Google rating and reviews on your public GemFort
          profile, we keep a copy of the rating and recent reviews (including
          reviewers&apos; public names and photos, as Google provides them) for
          no more than 30 days, then refresh or delete it. We also use the
          Google Places API to help you find your business on Google and to show
          its public Google details; your search text is sent to Google for that
          purpose. You can disconnect at any time. Disconnecting or deleting
          your account revokes GemFort&apos;s access with Google and deletes the
          stored token.
        </LegalParagraph>

        <LegalSubheading>K. Flight searches and third-party links</LegalSubheading>
        <LegalParagraph>
          If you use flight search, GemFort may send search parameters such as
          origin, destination, travel dates, passenger or cabin selections, and
          currency to Travelpayouts and Aviasales. Airport or city autocomplete
          may contact Travelpayouts directly from your device. GemFort can
          create or show an Aviasales booking link and may receive affiliate
          compensation if you use an eligible link. Booking, payment,
          ticketing, refunds, and the third party&apos;s privacy practices are
          controlled by that third party.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='how-we-use-data' title='4. How we use personal data'>
        <LegalParagraph>We use personal data to:</LegalParagraph>
        <LegalList ordered>
          <li>create and secure accounts, authenticate users, and recover or delete accounts;</li>
          <li>operate GemNet, GemTrack, profiles, listings, searches, requests, offers, transfers, services, reports, notifications, and other requested features;</li>
          <li>display information that you choose to publish and connect users with businesses or counterparties;</li>
          <li>review verification applications, prevent fraud and duplicate or impersonating accounts, investigate abuse, enforce rules, and protect users and the platform;</li>
          <li>store and retrieve your workspace records, media, documents, receipts, and preferences;</li>
          <li>send operational, security, transactional, and optional notification messages;</li>
          <li>connect and manage your Google Business Profile when you ask us to;</li>
          <li>provide exchange rates, flight search, and affiliate links;</li>
          <li>find and fix crashes and errors, monitor performance and security, keep backups and audit records, and improve reliability;</li>
          <li>comply with legal obligations, lawful requests, tax and accounting requirements, and dispute or safety processes; and</li>
          <li>respond to support requests and exercise or defend legal rights.</li>
        </LegalList>
        <LegalParagraph>
          We do not use advertising or marketing-analytics tools, and we do not
          use your data to show you ads. We use Firebase Crashlytics for crash
          reporting as described in section 3I.
        </LegalParagraph>
        <LegalParagraph>
          <strong>No anti-money-laundering checks on your behalf.</strong>{' '}
          GemFort&apos;s verification is a trust signal for the GemFort
          community. It is not customer due diligence, and GemFort does not
          monitor or report users&apos; transactions for anti-money-laundering
          purposes on their behalf. Gem dealers remain responsible for their own
          obligations, including under the Financial Transactions Reporting Act
          No. 6 of 2006 and the rules of the Financial Intelligence Unit of Sri
          Lanka.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='grounds-and-permissions' title='5. Legal grounds and permissions'>
        <LegalParagraph>
          Where privacy law requires a legal basis, the basis may include your
          consent, performing a contract with you or providing a service you
          asked for, compliance with a legal obligation, and our legitimate
          interests in running a secure platform and preventing fraud, where
          those interests are not overridden by your rights. The appropriate
          basis depends on the data and purpose.
        </LegalParagraph>
        <LegalParagraph>
          Device permissions are optional unless a feature needs them. GemFort
          can ask for access to the camera, photos (to choose images and to save
          photos you download), contacts, location while using the app,
          notifications, calendar and reminders (to add due dates), and
          biometric unlock. You can refuse or later withdraw access in your
          device settings, but the related feature may stop working. A refusal
          is never treated as permission.
        </LegalParagraph>
        <LegalParagraph>
          The app does not request microphone, background location, or call-log
          access. On Android 13 and later it does not request broad read access
          to your photo library; it uses the system photo picker instead.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='sharing' title='6. When we share personal data'>
        <LegalParagraph>We may share or make data available to:</LegalParagraph>
        <LegalList>
          <li><strong>Google (Firebase and Google Cloud)</strong> as our processor: Firebase Authentication, Cloud Firestore, Cloud Storage, Cloud Functions and Cloud Run, App Check, Cloud Messaging, Crashlytics, logging, monitoring, and related infrastructure;</li>
          <li><strong>Google Business Profile and Google Places</strong>, when you connect your Business Profile or use features that show your Google business details;</li>
          <li><strong>Apple and Google</strong>, when you use their sign-in, maps, geocoding, operating-system, push-notification, app-integrity, or app-distribution services;</li>
          <li><strong>Expo (EAS Update)</strong>, which delivers app updates to your device; your device contacts Expo&apos;s servers to check for updates, which shares technical data such as your IP address, app version, and platform;</li>
          <li><strong>Coinbase and open.er-api.com</strong>, which provide exchange rates; when the rates stored on our servers are out of date, your device asks these services for current rates directly. No account or personal data is sent, but the services can see your IP address and your device&apos;s network request details;</li>
          <li><strong>OpenStreetMap tile servers</strong> (currently tile.openstreetmap.de), which supply map images for the location picker; your device requests map tiles directly, so the server can see your IP address and the map area you are viewing;</li>
          <li><strong>Travelpayouts, Aviasales, and related travel providers</strong>, when you use flight search or booking links;</li>
          <li><strong>other GemFort users or the public</strong>, when you publish a business profile, listing, shareable link, public location, public contact channel, report outcome, or other content intended for sharing;</li>
          <li><strong>authorised GemFort reviewers, administrators, and service providers</strong>, for verification, moderation, fraud prevention, support, security, hosting, maintenance, and legal compliance;</li>
          <li><strong>professional advisers, regulators, law enforcement, or other parties</strong>, when required by law or necessary to protect rights, safety, users, or the platform; and</li>
          <li><strong>a successor or transaction party</strong>, if GemFort or relevant assets are reorganised, financed, sold, or transferred, subject to applicable law and appropriate safeguards.</li>
        </LegalList>
        <LegalParagraph>
          We do not sell personal data. We do not sell contacts, verification
          documents, or GemTrack records, and we do not use contact data to
          advertise to the people in your address book. Any material change to
          sharing or purpose will be reflected in an updated policy and, where
          required, a new consent request.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='where-stored' title='7. Where your data is stored'>
        <LegalParagraph>
          GemFort runs on Google Cloud through Firebase. Our Firestore database,
          Cloud Storage bucket, and Cloud Functions are located in Google
          Cloud&apos;s asia-south1 region (Mumbai, India). Some Firebase services
          are global or run in the United States, including Firebase
          Authentication, Cloud Messaging, and Crashlytics.
        </LegalParagraph>
        <LegalParagraph>
          This means <strong>your personal data is transferred to and stored
          outside Sri Lanka.</strong> Google processes this data on our behalf as
          our processor, under the Google Cloud Data Processing Addendum and
          Google&apos;s security commitments. Other providers listed in section 6
          may process data in their own countries. We transfer personal data
          outside Sri Lanka only as the PDPA allows, using the safeguards it
          recognises. Contact <Email /> if you want more information about a
          particular transfer.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='retention-and-deletion' title='8. Retention and deletion'>
        <LegalParagraph>
          We keep personal data only for as long as reasonably needed for the
          purposes in this policy, including account operation, security, fraud
          prevention, verification, dispute handling, legal compliance,
          accounting, and backup recovery.
        </LegalParagraph>
        <LegalTable>
          <thead className='border-b border-[var(--color-rule)] bg-[var(--color-paper-3)]'>
            <tr>
              <th className='px-4 py-4 font-bold text-[var(--color-ink)]'>Data category</th>
              <th className='px-4 py-4 font-bold text-[var(--color-ink)]'>How long we keep it</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-[var(--color-rule)]'>
            <tr><td className={cellHead}>Account and profile data</td><td className={cellBody}>Until you delete your account.</td></tr>
            <tr><td className={cellHead}>Verification documents (NIC or passport, BR certificate, and gem licence photos), NIC or passport number, and date of birth</td><td className={cellBody}>Deleted 90 days after a final decision on your verification request. The decision record and a keyed hash of your NIC or passport number are kept to prevent duplicate verifications (see section 3C).</td></tr>
            <tr><td className={cellHead}>Public listings and business content</td><td className={cellBody}>Until you delete them or your account. Copies others made, and caches outside GemFort, may persist.</td></tr>
            <tr><td className={cellHead}>GemTrack records, including financial and cheque records</td><td className={cellBody}>Until you delete them or your account, subject to any legally required accounting or dispute retention period.</td></tr>
            <tr><td className={cellHead}>Contacts and contact photos</td><td className={cellBody}>Until you delete them or your account.</td></tr>
            <tr><td className={cellHead}>Google Business Profile connection</td><td className={cellBody}>Until you disconnect or delete your account. Showcased Google reviews are kept for at most 30 days.</td></tr>
            <tr><td className={cellHead}>Crash reports</td><td className={cellBody}>Kept by Firebase Crashlytics for its standard retention period.</td></tr>
            <tr><td className={cellHead}>Notifications, push tokens, and operational logs</td><td className={cellBody}>Cloud Logging keeps default logs for 30 days and required audit logs for 400 days.</td></tr>
            <tr><td className={cellHead}>Backups and recovery copies</td><td className={cellBody}>Firestore point-in-time recovery covers the last 7 days; daily backups are kept for 14 days and weekly backups for 98 days. Deleted Cloud Storage files can be recovered for 30 days (soft delete), then are permanently removed.</td></tr>
          </tbody>
        </LegalTable>
        <LegalParagraph>
          You can delete your account from the account settings in the app.
          Deletion removes your account and the records and files linked to it,
          including your verification documents, business, gems, cheques, trips,
          receipts, listings, and any Google Business Profile connection.
          Records shared with another user may be kept in de-identified form
          where that user still needs them. Fraud and report records, legal
          evidence, and administrator audit records may be kept or anonymised
          where necessary and permitted by law. Deleted data can remain in the
          backups and recovery copies above until they expire.
        </LegalParagraph>
        <LegalParagraph>
          You can also request deletion without the app on the{' '}
          <Link href='/gemfort/delete-account' className={linkClass}>
            GemFort account deletion page
          </Link>
          . If you cannot sign in, email <Email /> from the address on your
          account with the subject &quot;GemFort account deletion request&quot;. Do
          not send your password or identity-document images by email. We
          confirm that the account is yours before deleting it.
        </LegalParagraph>
        <LegalParagraph>
          Deletion does not remove information another user lawfully copied
          from a public profile, listing, message, report, or shared record, and
          it does not control retention by independent third parties.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='rights-and-choices' title='9. Your rights and choices'>
        <LegalParagraph>
          Under the PDPA and other laws that may apply to you, you have the
          right to:
        </LegalParagraph>
        <LegalList>
          <li><strong>access</strong>: ask whether we process your personal data and get a copy of it;</li>
          <li><strong>correction</strong>: ask us to correct or complete inaccurate or incomplete data;</li>
          <li><strong>erasure</strong>: ask us to delete your personal data;</li>
          <li><strong>objection</strong>: object to processing based on our legitimate interests, and ask that decisions affecting you are not made only by automated means; and</li>
          <li><strong>withdraw consent</strong>: withdraw consent you gave at any time. This does not affect processing that already happened.</li>
        </LegalList>
        <LegalParagraph>
          Many of these you can do yourself in the app: edit your profile,
          delete records, turn off notifications and calendar sync, disconnect
          Google Business Profile, change device permissions, or delete your
          account.
        </LegalParagraph>
        <LegalParagraph>
          <strong>How to make a request.</strong> Email <Email /> from the email
          address on your GemFort account and tell us what you want. We may ask
          for more information to confirm it is you. We will respond within the
          time the PDPA requires and explain our decision. We may refuse or limit
          a request where the law permits, for example to protect another
          person&apos;s rights, keep evidence, prevent fraud, or meet a legal
          obligation; if so, we will tell you why and how to appeal.
        </LegalParagraph>
        <LegalParagraph>
          If you are not satisfied with our response, you can complain to the{' '}
          <a href='https://www.dpa.gov.lk/' className={linkClass} rel='noopener noreferrer'>
            Data Protection Authority of Sri Lanka
          </a>
          .
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='security' title='10. Security'>
        <LegalParagraph>
          GemFort uses Firebase Authentication, Firestore and Storage security
          rules, App Check, authenticated and validated API requests, HTTPS/TLS,
          role checks, encrypted storage of third-party tokens, and restricted,
          logged administrative access to verification documents. Public profile
          data is kept apart from private verification and business records. No
          online service is completely secure. You are responsible for
          protecting your device, your sign-in details, and any information you
          choose to publish or share.
        </LegalParagraph>
        <LegalParagraph>
          <strong>Data breaches.</strong> If a personal data breach happens, we
          will notify the Data Protection Authority of Sri Lanka, and tell
          affected people without undue delay where the breach is likely to harm
          them, as the PDPA and the Authority&apos;s rules require.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='children' title='11. Children'>
        <LegalParagraph>
          GemFort is a business and trading service for adults.{' '}
          <strong>You must be 18 or older to use GemFort.</strong> The service is
          not directed at children, and we do not knowingly collect personal
          data from anyone under 18. If you believe a child has given us
          personal data, contact <Email /> and we will delete it.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='third-party-services' title='12. Third-party services and links'>
        <LegalParagraph>
          GemFort may open external certificate portals, maps, travel sites,
          app-store services, identity providers, Google Business Profile, or
          other third-party links. Those services have their own terms and
          privacy policies. GemFort does not control their data practices and is
          not responsible for content or transactions completed outside GemFort.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='changes' title='13. Changes'>
        <LegalParagraph>
          We may update this policy when the service, the law, or our data
          practices change. We will post the updated version with a new
          &quot;Last updated&quot; date and, where required, notify you in the app or
          ask for your consent again. Continued use after the effective date of
          an update is subject to the updated policy to the extent permitted by
          law.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id='contact' title='14. Contact'>
        <LegalCallout>
          <p className='font-semibold'>Privacy requests and general support</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className='mt-2 inline-block text-[var(--color-accent-strong)] underline underline-offset-4'>
            {CONTACT_EMAIL}
          </a>
          <p className='mt-4'>
            GemFort by Orbitra Tech · 198/3 Sheikh Jamaldeen Road, Beruwala,
            Sri Lanka
          </p>
          <p className='mt-4 text-xs text-[var(--color-ink-muted)]'>
            Controller: Orbitra Tech (Pvt) Ltd.
          </p>
        </LegalCallout>
      </LegalSection>
    </GemFortLegalPage>
  );
}
