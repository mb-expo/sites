    // Single configurable video URL (swap in hosted MP4, YouTube, or Google Drive link)
    const VIDEO_TOUR_URL = 'https://youtu.be/PFbQeJ4KO5s';

    // Application State
    let currentLang = 'fr';
    const bookingWhatsAppUrl = 'https://wa.me/12016670974?s=p';
    const BOOKING_RATES = {
      weekday: 22500,
      weekend: 26000,
      weekly: 20000,
      monthly: 17000,
      weeklyMinimum: 7,
      monthlyMinimum: 28,
      cleaning: 10000,
      securityDeposit: 25000,
      bookingDepositPercent: 50,
      pailloteStay: 5000,
      pailloteEventDay: 10000,
    };

    // Translations Dictionary (FR / EN)
    const i18n = {
      fr: {
        headerSub: 'Kpogan, Lomé • Togo',
        calendarTitle: 'Disponibilités',
        calendarSubtitle: 'Consultez les dates réservées et choisissez votre séjour.',
        calendarSetupRequired: 'Configuration requise',
        calendarSetupLink: 'Guide de configuration Supabase',
        calendarAvailable: 'Disponible',
        calendarBooked: 'Réservé',
        calendarSelected: 'Sélectionné',
        calendarCheckoutHint: 'Les dates réservées correspondent aux nuitées; un départ peut coïncider avec l’arrivée du prochain séjour.',
        calendarSetupMessage: 'Le calendrier partagé doit encore être configuré par l’hôte. Veuillez demander la disponibilité sur WhatsApp avant de confirmer votre réservation.',
        calendarLoadingMessage: 'Chargement des disponibilités…',
        calendarReadyMessage: 'Calendrier des réservations confirmées à jour.',
        calendarLoadError: 'Impossible de charger le calendrier. Réessayez plus tard ou demandez la disponibilité sur WhatsApp.',
        calendarRefreshError: 'Impossible de synchroniser le calendrier en direct. Les disponibilités seront actualisées automatiquement.',
        calendarSelectedCheckin: 'Arrivée sélectionnée. Choisissez maintenant votre date de départ.',
        calendarSelectedCheckout: 'Dates sélectionnées et disponibilité vérifiée.',
        calendarBookedDateError: 'Cette date est déjà réservée. Choisissez une autre date d’arrivée.',
        calendarBookedRangeError: 'Une ou plusieurs nuitées de cette période sont déjà réservées.',
        calendarInvalidRangeError: 'Choisissez une date de départ postérieure à l’arrivée.',
        calendarDateFieldError: 'Les dates sélectionnées sont déjà réservées.',
        calendarMonthFormat: 'long',
        availabilityTab: 'Disponibilités',
        adminTab: 'Administration',
        adminSignInTitle: 'Connexion administrateur',
        adminSignInHelp: "L'accès est réservé à l'administrateur autorisé.",
        adminEmailLabel: 'Courriel administrateur',
        adminPasswordLabel: 'Mot de passe',
        adminSignInButton: 'Connexion administrateur',
        adminPanelTitle: 'Administration du calendrier',
        adminPanelHelp: 'Ajoutez ici les dates des réservations confirmées pour bloquer leur disponibilité sur le site.',
        adminSignOutButton: 'Déconnexion',
        adminBookingCheckin: 'Arrivée',
        adminBookingCheckout: 'Départ',
        adminAddBookingButton: 'Ajouter une réservation confirmée',
        adminUpcomingTitle: 'Réservations à venir',
        adminSignInError: 'Connexion impossible. Vérifiez vos identifiants.',
        adminAccessDenied: "Ce compte n'est pas autorisé à administrer le calendrier.",
        adminLoginRequired: 'Connectez-vous avec le compte administrateur autorisé.',
        adminBookingDateError: 'Choisissez des dates valides et futures.',
        adminBookingConflict: 'Ces dates chevauchent une réservation existante.',
        adminBookingSaveError: 'Impossible d’enregistrer la réservation. Réessayez.',
        adminBookingLoadError: 'Impossible de charger les réservations à venir.',
        adminBookingSaved: 'Réservation ajoutée au calendrier.',
        adminBookingRemove: 'Libérer ces dates',
        adminBookingRemoveConfirm: 'Supprimer cette réservation confirmée et libérer ces dates ?',
        adminBookingRemoveError: 'Impossible de supprimer la réservation.',
        adminBookingRemoved: 'Réservation supprimée.',
        adminNoBookings: 'Aucune réservation à venir.',
        adminSignOutError: 'Impossible de fermer la session administrateur.',
        calendarSupabaseLibraryError: 'Le service du calendrier ne s’est pas chargé. Actualisez la page ou demandez la disponibilité sur WhatsApp.',
        locationBadge: '200m du goudron • À quelques min de la plage',
        heroEyebrow: 'Maison de luxe • 3 Chambres',
        heroCardTitle: 'Posez vos valises comme à la maison',
        directSaveBadge: '−15% sans frais Airbnb',
        heroTitle: 'Votre séjour privé à Kpogan, Lomé',
        heroDesc: "Réservez directement avec le propriétaire sur WhatsApp pour profiter du meilleur tarif garanti (0% commission plateforme) et d'un accueil personnalisé.",
        heroBookCta: 'Estimation de mon séjour (2 nuits+)',
        heroVideoBtn: 'Visite vidéo',
        heroContactBtn: 'Contacts directs',
        videoBadge: 'Visite guidée • 2m58',
        videoTitle: 'Découvrez la maison en vidéo',
        videoSub: "Salon VIP, cuisine moderne, suite parentale, terrasses, garage et paillote BBQ à l'étage.",
        videoPlayBtn: 'Regarder la vidéo ici',
        videoHideBtn: 'Masquer la vidéo',
        videoCopyBtn: 'Copier',
        videoFallbackTitle: 'Vidéo locale non détectée dans cet aperçu',
        videoFallbackDesc: 'Hébergez votre fichier MP4 sur Netlify, YouTube ou Google Drive puis remplacez VIDEO_TOUR_URL dans le code.',
        amenitiesTitle: 'Atouts & Équipements',
        am1Title: '3 Chambres',
        am1Sub: 'Suite parentale + 2 ch.',
        am2Title: 'Salon VIP',
        am2Sub: 'TV écran plat & salle à manger',
        am3Title: 'Cuisine moderne',
        am3Sub: 'Îlot central, four, frigo',
        am4Title: '2 Salles de bain',
        am4Sub: '1 privée + 1 partagée',
        am5Title: 'Clim & Solaire',
        am5Sub: 'Ventilos & lampes solaires',
        am6Title: 'Vaste garage',
        am6Sub: 'Terrasses avant & arrière',
        am7Title: 'Wi-Fi gratuit',
        am7Sub: 'Fibre Canalbox incluse',
        am8Title: 'Sécurisé 24/7',
        am8Sub: 'Caméras & clôture',
        pailloteHighlightTitle: "Option : Paillote à l'étage + Barbecue",
        pailloteHighlightSub: 'Parfait pour vos soirées grillades en famille ou entre amis.',
        calcTitle: 'Calculer mon séjour & réserver',
        calcSub: 'Estimation avant votre demande WhatsApp',
        zeroFeePill: '0% frais OTA',
        lblCheckin: 'Arrivée',
        lblCheckout: 'Départ',
        lblDuration: 'Durée estimée :',
        lblGuests: 'Voyageurs',
        lblPayment: "Paiement de l'acompte",
        payMobileMoney: 'T-Money / Flooz',
        payBankTransfer: 'Virement bancaire',
        estimateTitle: 'Estimation du séjour',
        roomSubtotalLabel: 'Hébergement',
        cleaningFeeLabel: 'Forfait ménage (par séjour)',
        pailloteFeeLabel: 'Paillote + BBQ',
        stayTotalLabel: 'Total estimé du séjour',
        bookingDepositLabel: 'Acompte à verser pour confirmer (50 %)',
        balanceLabel: "Solde à régler à l'arrivée",
        securityDepositLabel: "Caution remboursable à l'arrivée",
        arrivalTotalLabel: "À régler à l'arrivée (solde + caution)",
        estimateNotice: "Les jours fériés sont facturés au tarif normal du jour de la semaine. Estimation indicative, sous réserve de disponibilité.",
        estimateNoDates: 'Choisissez des dates valides pour calculer le tarif.',
        estimateInvalidDates: "La date de départ doit être postérieure à la date d'arrivée.",
        estimatePastDate: "La date d'arrivée ne peut pas être dans le passé.",
        estimateWeekendMinimum: 'Un séjour incluant le week-end nécessite au moins 2 nuits.',
        estimateInvalidPailloteDays: 'Indiquez au moins un jour de réception pour calculer l’option.',
        estimateStandardRate: 'Tarif standard : {weekdays} nuit(s) en semaine + {weekends} nuit(s) week-end',
        estimateWeeklyRate: 'Tarif semaine : {rate} / nuit (séjour de 7 à 27 nuits)',
        estimateMonthlyRate: 'Tarif mois : {rate} / nuit (séjour de 28 nuits ou plus)',
        pailloteModeLabel: "Type d'accès",
        pailloteStayOption: 'Accès par séjour — 5 000 FCFA',
        pailloteEventOption: 'Réception — 10 000 FCFA / jour',
        pailloteDaysLabel: 'Jours de réception',
        optPailloteTitle: "Ajouter la Paillote à l'étage + BBQ",
        optPailloteSub: '5 000 FCFA par séjour, ou 10 000 FCFA par jour pour une réception.',
        optIncludeVideo: 'Inclure le lien de la visite vidéo dans mon message',
        btnSendWa: 'Vérifier la disponibilité sur WhatsApp',
        waDisclaimer: "Acompte de 50 % pour confirmer les dates • Solde et caution remboursable à régler à l'arrivée.",
        contactsTitle: 'Contacts directs & Localisation',
        contactPrimary: 'Ligne principale (WhatsApp & Appel)',
        contactSecondary: 'Ligne secondaire (WhatsApp & Appel)',
        btnMaps: 'Google Maps',
        btnShare: 'Partager le lien',
        footerNote: 'Kpogan, Lomé, Togo • Réservation directe sécurisée',
        stickyTag: 'Direct • 0% frais',
        stickyCta: 'Réserver sur WhatsApp',
        nightSingular: 'nuit',
        nightPlural: 'nuits',
        copyPhoneToast: 'Numéro copié !',
        copyVideoToast: 'Lien vidéo copié !',
        copyLinkToast: 'Lien de la page copié !',
      },
      en: {
        headerSub: 'Kpogan, Lomé • Togo',
        calendarTitle: 'Availability',
        calendarSubtitle: 'See booked dates and choose your stay.',
        calendarSetupRequired: 'Setup required',
        calendarSetupLink: 'Supabase setup guide',
        calendarAvailable: 'Available',
        calendarBooked: 'Booked',
        calendarSelected: 'Selected',
        calendarCheckoutHint: 'Booked dates represent overnight stays; checkout may fall on the next guest’s check-in date.',
        calendarSetupMessage: 'The shared calendar still needs to be set up by the host. Please ask about availability on WhatsApp before confirming your reservation.',
        calendarLoadingMessage: 'Loading availability…',
        calendarReadyMessage: 'Calendar of confirmed bookings is up to date.',
        calendarLoadError: 'Could not load the calendar. Try again later or ask about availability on WhatsApp.',
        calendarRefreshError: 'Live calendar sync is unavailable. Availability will refresh automatically.',
        calendarSelectedCheckin: 'Check-in selected. Now choose your check-out date.',
        calendarSelectedCheckout: 'Dates selected and availability checked.',
        calendarBookedDateError: 'This date is already booked. Choose a different check-in date.',
        calendarBookedRangeError: 'One or more nights in this period are already booked.',
        calendarInvalidRangeError: 'Choose a check-out date after check-in.',
        calendarDateFieldError: 'The selected dates are already booked.',
        calendarMonthFormat: 'long',
        availabilityTab: 'Availability',
        adminTab: 'Admin',
        adminSignInTitle: 'Admin sign in',
        adminSignInHelp: 'Calendar administration is restricted to the authorized admin account.',
        adminEmailLabel: 'Admin email',
        adminPasswordLabel: 'Password',
        adminSignInButton: 'Admin sign in',
        adminPanelTitle: 'Calendar administration',
        adminPanelHelp: 'Add dates for confirmed bookings here to block them on the public calendar.',
        adminSignOutButton: 'Sign out',
        adminBookingCheckin: 'Check-in',
        adminBookingCheckout: 'Check-out',
        adminAddBookingButton: 'Add confirmed booking',
        adminUpcomingTitle: 'Upcoming bookings',
        adminSignInError: 'Could not sign in. Check your credentials.',
        adminAccessDenied: 'This account is not authorized to administer the calendar.',
        adminLoginRequired: 'Sign in with the authorized administrator account.',
        adminBookingDateError: 'Choose valid future dates.',
        adminBookingConflict: 'These dates overlap an existing booking.',
        adminBookingSaveError: 'Could not save the booking. Please try again.',
        adminBookingLoadError: 'Could not load upcoming bookings.',
        adminBookingSaved: 'Booking added to the calendar.',
        adminBookingRemove: 'Release these dates',
        adminBookingRemoveConfirm: 'Delete this confirmed booking and release these dates?',
        adminBookingRemoveError: 'Could not remove the booking.',
        adminBookingRemoved: 'Booking removed.',
        adminNoBookings: 'No upcoming bookings.',
        adminSignOutError: 'Could not sign out the admin session.',
        calendarSupabaseLibraryError: 'The calendar service did not load. Refresh the page or ask about availability on WhatsApp.',
        locationBadge: '200m from paved road • Minutes to the beach',
        heroEyebrow: 'Luxury Rental • 3 Bedrooms',
        heroCardTitle: 'Unpack and feel right at home',
        directSaveBadge: 'Save 15% vs. Airbnb',
        heroTitle: 'Your private stay in Kpogan, Lomé',
        heroDesc: 'Book directly with the host on WhatsApp for the guaranteed best rate (0% platform commission) and personalized check-in.',
        heroBookCta: 'Estimation of my stay (2+ nights)',
        heroVideoBtn: 'Video Tour',
        heroContactBtn: 'Direct Contacts',
        videoBadge: 'Guided Tour • 2m58',
        videoTitle: 'Watch the full house tour',
        videoSub: 'VIP lounge, modern kitchen, master suite, terraces, garage, and rooftop paillote + BBQ.',
        videoPlayBtn: 'Watch video here',
        videoHideBtn: 'Hide video',
        videoCopyBtn: 'Copy',
        videoFallbackTitle: 'Local video file not detected in this preview',
        videoFallbackDesc: 'Host your MP4 on Netlify, YouTube, or Google Drive and update VIDEO_TOUR_URL in the code.',
        amenitiesTitle: 'Highlights & Amenities',
        am1Title: '3 Bedrooms',
        am1Sub: 'Master suite + 2 bedrooms',
        am2Title: 'VIP Lounge',
        am2Sub: 'Smart TV & dining room',
        am3Title: 'Modern Kitchen',
        am3Sub: 'Center island, oven, fridge',
        am4Title: '2 Bathrooms',
        am4Sub: '1 en-suite + 1 shared',
        am5Title: 'AC & Solar Backup',
        am5Sub: 'Rechargeable fans & lamps',
        am6Title: 'Large Garage',
        am6Sub: 'Front & rear terraces',
        am7Title: 'Free Wi-Fi',
        am7Sub: 'Canalbox fiber included',
        am8Title: '24/7 Security',
        am8Sub: 'CCTV cameras & gated wall',
        pailloteHighlightTitle: 'Optional: 2nd-Floor Paillote + BBQ',
        pailloteHighlightSub: 'Ideal for family gatherings and weekend cookouts.',
        calcTitle: 'Estimate your stay & book',
        calcSub: 'See an estimate before requesting on WhatsApp',
        zeroFeePill: '0% OTA fees',
        lblCheckin: 'Check-in',
        lblCheckout: 'Check-out',
        lblDuration: 'Estimated stay:',
        lblGuests: 'Guests',
        lblPayment: 'Deposit payment method',
        payMobileMoney: 'T-Money / Flooz',
        payBankTransfer: 'Bank transfer',
        estimateTitle: 'Stay estimate',
        roomSubtotalLabel: 'Accommodation',
        cleaningFeeLabel: 'Cleaning fee (per stay)',
        pailloteFeeLabel: 'Paillote + BBQ',
        stayTotalLabel: 'Estimated stay total',
        bookingDepositLabel: 'Booking deposit due to confirm (50%)',
        balanceLabel: 'Balance due at check-in',
        securityDepositLabel: 'Refundable security deposit at check-in',
        arrivalTotalLabel: 'Due at check-in (balance + security deposit)',
        estimateNotice: 'Public holidays are charged at the normal rate for that day of the week. Estimate only; subject to availability.',
        estimateNoDates: 'Choose valid dates to calculate your rate.',
        estimateInvalidDates: 'Check-out must be after check-in.',
        estimatePastDate: 'Check-in cannot be in the past.',
        estimateWeekendMinimum: 'Stays that include a weekend require at least 2 nights.',
        estimateInvalidPailloteDays: 'Enter at least one event day to calculate this add-on.',
        estimateStandardRate: 'Standard rate: {weekdays} weekday night(s) + {weekends} weekend night(s)',
        estimateWeeklyRate: 'Weekly rate: {rate} / night (7–27-night stay)',
        estimateMonthlyRate: 'Monthly rate: {rate} / night (28 nights or more)',
        pailloteModeLabel: 'Access type',
        pailloteStayOption: 'Per stay — 5,000 CFA',
        pailloteEventOption: 'Event — 10,000 CFA / day',
        pailloteDaysLabel: 'Event days',
        optPailloteTitle: 'Add 2nd-Floor Paillote + BBQ',
        optPailloteSub: '5,000 CFA per stay, or 10,000 CFA per day for an event.',
        optIncludeVideo: 'Include the video tour link in my message',
        btnSendWa: 'Check availability on WhatsApp',
        waDisclaimer: '50% deposit to confirm dates • Balance and refundable security deposit due at check-in.',
        contactsTitle: 'Direct Contacts & Location',
        contactPrimary: 'Primary line (WhatsApp & Call)',
        contactSecondary: 'Secondary line (WhatsApp & Call)',
        btnMaps: 'Google Maps',
        btnShare: 'Share link',
        footerNote: 'Kpogan, Lomé, Togo • Secure direct booking',
        stickyTag: 'Direct • 0% fee',
        stickyCta: 'Book on WhatsApp',
        nightSingular: 'night',
        nightPlural: 'nights',
        copyPhoneToast: 'Number copied!',
        copyVideoToast: 'Video link copied!',
        copyLinkToast: 'Page link copied!',
      }
    };

    // Switch Language
    function setLanguage(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;

      // Toggle button active styles
      const frBtn = document.getElementById('btnLangFr');
      const enBtn = document.getElementById('btnLangEn');
      if (lang === 'fr') {
        frBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-full bg-white text-ocean-950 shadow-sm transition-all';
        enBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-full text-white/80 hover:text-white transition-all';
      } else {
        enBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-full bg-white text-ocean-950 shadow-sm transition-all';
        frBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-full text-white/80 hover:text-white transition-all';
      }

      // Translate all [data-i18n] nodes
      const dict = i18n[lang];
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
          el.textContent = dict[key];
        }
      });

      // Keep toggle button label accurate if player is currently open
      const container = document.getElementById('inlineVideoContainer');
      const lbl = document.getElementById('btnToggleVideoLabel');
      if (container && !container.classList.contains('hidden') && lbl) {
        lbl.textContent = dict.videoHideBtn;
      }

      updateBookingQuote();
      if (calendarReady) renderAvailabilityCalendar();
      if (calendarClient && !document.getElementById('adminPanel').classList.contains('hidden')) {
        loadAdminBookings();
      }
    }

    // Default dates to upcoming Friday -> Sunday (2 nights)
    function bookingTodayISO() {
      const dateParts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Africa/Lome',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).formatToParts(new Date());
      const parts = Object.fromEntries(dateParts.map((part) => [part.type, part.value]));
      return `${parts.year}-${parts.month}-${parts.day}`;
    }

    function initDefaultDates() {
      const [todayYear, todayMonth, todayDay] = bookingTodayISO().split('-').map(Number);
      const today = new Date(todayYear, todayMonth - 1, todayDay);
      const dayOfWeek = today.getDay(); // 0=Sun ... 5=Fri
      let daysUntilFriday = (5 - dayOfWeek + 7) % 7;
      if (daysUntilFriday === 0) daysUntilFriday = 7;

      const friday = new Date(today);
      friday.setDate(today.getDate() + daysUntilFriday);

      const sunday = new Date(friday);
      sunday.setDate(friday.getDate() + 2);

      const fmt = (date) =>
        `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      const checkinValue = fmt(friday);
      document.getElementById('checkinDate').value = checkinValue;
      document.getElementById('checkoutDate').value = fmt(sunday);
      document.getElementById('checkinDate').min = fmt(today);
      document.getElementById('checkoutDate').min = fmt(today);
      document.getElementById('adminCheckin').min = fmt(today);
      document.getElementById('adminCheckout').min = fmt(today);
      const [year, month] = checkinValue.split('-').map(Number);
      calendarViewDate = new Date(Date.UTC(year, month - 1, 1));
    }

    function parseBookingDate(value) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
      const [year, month, day] = value.split('-').map(Number);
      const timestamp = Date.UTC(year, month - 1, day);
      const parsed = new Date(timestamp);
      if (
        parsed.getUTCFullYear() !== year ||
        parsed.getUTCMonth() !== month - 1 ||
        parsed.getUTCDate() !== day
      ) return null;
      return timestamp;
    }

    function formatCFA(amount) {
      const formatted = Math.round(amount).toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'en-US');
      return `${formatted} ${currentLang === 'fr' ? 'FCFA' : 'CFA'}`;
    }

    function getBookingQuote() {
      const inVal = document.getElementById('checkinDate').value;
      const outVal = document.getElementById('checkoutDate').value;
      const checkin = parseBookingDate(inVal);
      const checkout = parseBookingDate(outVal);
      const nights = checkin !== null && checkout !== null && checkout > checkin
        ? (checkout - checkin) / 86400000
        : 0;
      let weekdayNights = 0;
      let weekendNights = 0;

      for (let night = 0; night < nights; night += 1) {
        const day = new Date(checkin + night * 86400000).getUTCDay();
        if (day === 0 || day === 5 || day === 6) weekendNights += 1;
        else weekdayNights += 1;
      }

      let ratePlan = 'standard';
      let accommodationTotal = 0;
      let nightlyRate = 0;
      if (nights >= BOOKING_RATES.monthlyMinimum) {
        ratePlan = 'monthly';
        nightlyRate = BOOKING_RATES.monthly;
        accommodationTotal = nights * nightlyRate;
      } else if (nights >= BOOKING_RATES.weeklyMinimum) {
        ratePlan = 'weekly';
        nightlyRate = BOOKING_RATES.weekly;
        accommodationTotal = nights * nightlyRate;
      } else {
        accommodationTotal =
          weekdayNights * BOOKING_RATES.weekday +
          weekendNights * BOOKING_RATES.weekend;
      }

      const pailloteSelected = document.getElementById('pailloteToggle').checked;
      const pailloteMode = document.getElementById('pailloteMode').value;
      const pailloteDays = Number.parseInt(document.getElementById('pailloteDays').value, 10);
      const pailloteDaysValid = !pailloteSelected ||
        pailloteMode !== 'event' ||
        (Number.isInteger(pailloteDays) && pailloteDays >= 1 && pailloteDays <= 90);
      const pailloteFee = !pailloteSelected
        ? 0
        : pailloteMode === 'event'
          ? (pailloteDaysValid ? pailloteDays * BOOKING_RATES.pailloteEventDay : 0)
          : BOOKING_RATES.pailloteStay;
      const cleaningFee = BOOKING_RATES.cleaning;
      const stayTotal = accommodationTotal + cleaningFee + pailloteFee;
      const bookingDeposit = stayTotal * BOOKING_RATES.bookingDepositPercent / 100;
      const balanceAtCheckin = stayTotal - bookingDeposit;
      const arrivalTotal = balanceAtCheckin + BOOKING_RATES.securityDeposit;

      let error = '';
      if (!inVal || !outVal) error = i18n[currentLang].estimateNoDates;
      else if (!nights) error = i18n[currentLang].estimateInvalidDates;
      else if (inVal < bookingTodayISO()) error = i18n[currentLang].estimatePastDate;
      else if (calendarReady && isBookingRangeBooked(inVal, outVal)) error = i18n[currentLang].calendarDateFieldError;
      else if (weekendNights > 0 && nights < 2) error = i18n[currentLang].estimateWeekendMinimum;
      else if (!pailloteDaysValid) error = i18n[currentLang].estimateInvalidPailloteDays;

      return {
        checkin: inVal,
        checkout: outVal,
        nights,
        weekdayNights,
        weekendNights,
        ratePlan,
        nightlyRate,
        accommodationTotal,
        cleaningFee,
        pailloteSelected,
        pailloteMode,
        pailloteDays,
        pailloteFee,
        stayTotal,
        bookingDeposit,
        balanceAtCheckin,
        securityDeposit: BOOKING_RATES.securityDeposit,
        arrivalTotal,
        error,
      };
    }

    function updateBookingQuote() {
      const quote = getBookingQuote();
      const nights = quote.nights;
      const dict = i18n[currentLang];
      const unit = nights === 1 ? dict.nightSingular : dict.nightPlural;
      const label = document.getElementById('nightsCountLabel');
      const sticky = document.getElementById('stickyNightsLabel');
      if (label) label.textContent = `${nights} ${unit}`;
      if (sticky) {
        sticky.textContent = currentLang === 'fr'
          ? `${nights} ${unit} • Villa 3 ch.`
          : `${nights} ${unit} • 3-BR Villa`;
      }

      const planLabel = document.getElementById('ratePlanLabel');
      const estimateError = document.getElementById('estimateError');
      const weekdayTemplate = dict.estimateStandardRate;
      if (quote.ratePlan === 'monthly') {
        planLabel.textContent = dict.estimateMonthlyRate.replace('{rate}', formatCFA(quote.nightlyRate));
      } else if (quote.ratePlan === 'weekly') {
        planLabel.textContent = dict.estimateWeeklyRate.replace('{rate}', formatCFA(quote.nightlyRate));
      } else {
        planLabel.textContent = weekdayTemplate
          .replace('{weekdays}', quote.weekdayNights)
          .replace('{weekends}', quote.weekendNights);
      }

      document.getElementById('roomSubtotal').textContent = quote.nights ? formatCFA(quote.accommodationTotal) : '—';
      document.getElementById('cleaningFee').textContent = formatCFA(quote.cleaningFee);
      document.getElementById('pailloteEstimateRow').classList.toggle('hidden', !quote.pailloteSelected);
      document.getElementById('pailloteFee').textContent = formatCFA(quote.pailloteFee);
      document.getElementById('stayTotal').textContent = quote.nights ? formatCFA(quote.stayTotal) : '—';
      document.getElementById('bookingDeposit').textContent = quote.nights ? formatCFA(quote.bookingDeposit) : '—';
      document.getElementById('balanceAtCheckin').textContent = quote.nights ? formatCFA(quote.balanceAtCheckin) : '—';
      document.getElementById('securityDeposit').textContent = formatCFA(quote.securityDeposit);
      document.getElementById('arrivalTotal').textContent = quote.nights ? formatCFA(quote.arrivalTotal) : '—';
      estimateError.textContent = quote.error;
      estimateError.classList.toggle('hidden', !quote.error);
    }

    let calendarClient = null;
    let calendarBookings = [];
    let calendarReady = false;
    let calendarAdminAuthorized = false;
    let calendarViewDate = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1));

    function isoDateFromUtc(date) {
      return date.toISOString().slice(0, 10);
    }

    function isDateBooked(date) {
      return calendarBookings.some((booking) => booking.check_in <= date && date < booking.check_out);
    }

    function isBookingRangeBooked(checkin, checkout) {
      return calendarBookings.some((booking) => booking.check_in < checkout && booking.check_out > checkin);
    }

    function setCalendarMessage(key, isError = false) {
      const status = document.getElementById('calendarStatus');
      status.textContent = i18n[currentLang][key];
      status.classList.toggle('text-red-700', isError);
      status.classList.toggle('text-slate-600', !isError);
    }

    function renderAvailabilityCalendar() {
      const dict = i18n[currentLang];
      const monthLabel = document.getElementById('calendarMonthLabel');
      const weekdayRow = document.getElementById('calendarWeekdays');
      const calendarGrid = document.getElementById('calendarGrid');
      const year = calendarViewDate.getUTCFullYear();
      const month = calendarViewDate.getUTCMonth();
      monthLabel.textContent = calendarViewDate.toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : 'en-US', {
        month: dict.calendarMonthFormat,
        year: 'numeric',
        timeZone: 'UTC',
      });
      document.getElementById('calendarPrevMonth').setAttribute(
        'aria-label',
        currentLang === 'fr' ? 'Mois précédent' : 'Previous month'
      );
      document.getElementById('calendarNextMonth').setAttribute(
        'aria-label',
        currentLang === 'fr' ? 'Mois suivant' : 'Next month'
      );

      weekdayRow.replaceChildren();
      const weekdayFormatter = new Intl.DateTimeFormat(currentLang === 'fr' ? 'fr-FR' : 'en-US', {
        weekday: 'short',
        timeZone: 'UTC',
      });
      for (let index = 0; index < 7; index += 1) {
        const weekday = document.createElement('span');
        weekday.textContent = weekdayFormatter.format(new Date(Date.UTC(2024, 0, 1 + index)));
        weekdayRow.appendChild(weekday);
      }

      calendarGrid.replaceChildren();
      const firstDay = new Date(Date.UTC(year, month, 1));
      const mondayFirstOffset = (firstDay.getUTCDay() + 6) % 7;
      const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
      const today = bookingTodayISO();
      const checkin = document.getElementById('checkinDate').value;
      const checkout = document.getElementById('checkoutDate').value;
      const selectedRange = checkin && checkout && checkout > checkin;

      for (let index = 0; index < mondayFirstOffset; index += 1) {
        const spacer = document.createElement('span');
        spacer.setAttribute('aria-hidden', 'true');
        calendarGrid.appendChild(spacer);
      }

      for (let day = 1; day <= daysInMonth; day += 1) {
        const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const booked = isDateBooked(date);
        const inSelectedRange = selectedRange && checkin <= date && date < checkout;
        const isCheckin = date === checkin;
        const isCheckout = date === checkout;
        const dayButton = document.createElement('button');
        dayButton.type = 'button';
        dayButton.textContent = String(day);
        dayButton.setAttribute('role', 'gridcell');
        dayButton.setAttribute(
          'aria-label',
          `${new Date(`${date}T00:00:00Z`).toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : 'en-US', {
            dateStyle: 'full',
            timeZone: 'UTC',
          })} — ${booked ? dict.calendarBooked : dict.calendarAvailable}`
        );
        dayButton.className = 'aspect-square rounded-lg border text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1';
        if (booked) {
          dayButton.classList.add('border-red-200', 'bg-red-100', 'text-red-800');
        } else if (inSelectedRange || isCheckin || isCheckout) {
          dayButton.classList.add('border-ocean-300', 'bg-ocean-100', 'text-ocean-950');
        } else {
          dayButton.classList.add('border-slate-200', 'bg-white', 'text-slate-700', 'hover:border-ocean-400', 'hover:bg-ocean-50');
        }
        if (isCheckin || isCheckout) dayButton.setAttribute('aria-pressed', 'true');
        dayButton.disabled = date < today;
        if (dayButton.disabled) dayButton.classList.add('cursor-not-allowed', 'opacity-40');
        dayButton.addEventListener('click', () => selectCalendarDate(date));
        calendarGrid.appendChild(dayButton);
      }
    }

    function selectCalendarDate(date) {
      const checkinInput = document.getElementById('checkinDate');
      const checkoutInput = document.getElementById('checkoutDate');
      if (!checkinInput.value || (checkinInput.value && checkoutInput.value)) {
        if (isDateBooked(date)) {
          setCalendarMessage('calendarBookedDateError', true);
          return;
        }
        checkinInput.value = date;
        checkoutInput.value = '';
        checkoutInput.min = isoDateFromUtc(new Date(parseBookingDate(date) + 86400000));
        setCalendarMessage('calendarSelectedCheckin');
      } else if (date <= checkinInput.value) {
        if (isDateBooked(date)) {
          setCalendarMessage('calendarBookedDateError', true);
          return;
        }
        checkinInput.value = date;
        checkoutInput.value = '';
        checkoutInput.min = isoDateFromUtc(new Date(parseBookingDate(date) + 86400000));
        setCalendarMessage('calendarSelectedCheckin');
      } else if (isBookingRangeBooked(checkinInput.value, date)) {
        setCalendarMessage('calendarBookedRangeError', true);
        return;
      } else {
        checkoutInput.value = date;
        setCalendarMessage('calendarSelectedCheckout');
      }
      updateBookingQuote();
      renderAvailabilityCalendar();
    }

    async function loadCalendarBookings() {
      if (!calendarClient) return;
      setCalendarMessage('calendarLoadingMessage');
      const today = bookingTodayISO();
      const { data, error } = await calendarClient
        .from('villa_bookings')
        .select('check_in,check_out')
        .gte('check_out', today)
        .order('check_in', { ascending: true });
      if (error) {
        calendarReady = false;
        document.getElementById('calendarContent').classList.add('hidden');
        document.getElementById('calendarConnectionBadge').textContent =
          currentLang === 'fr' ? 'Erreur de connexion' : 'Connection error';
        setCalendarMessage('calendarLoadError', true);
        console.error('Unable to load confirmed booking dates:', error.message);
        return;
      }
      calendarBookings = data || [];
      calendarReady = true;
      document.getElementById('calendarContent').classList.remove('hidden');
      document.getElementById('calendarConnectionBadge').textContent =
        currentLang === 'fr' ? 'À jour' : 'Live';
      renderAvailabilityCalendar();
      setCalendarMessage('calendarReadyMessage');
      if (!document.getElementById('adminPanel').classList.contains('hidden')) {
        await loadAdminBookings();
      }

      updateBookingQuote();
    }

    async function loadAdminBookings() {
      const list = document.getElementById('adminBookingsList');
      list.replaceChildren();
      const today = bookingTodayISO();
      const { data, error } = await calendarClient
        .from('villa_bookings')
        .select('check_in,check_out')
        .gte('check_out', today)
        .order('check_in', { ascending: true });
      if (error) {
        setAdminMessage('adminBookingLoadError', true);
        console.error('Unable to load admin bookings:', error.message);
        return;
      }
      if (!data.length) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'text-xs text-slate-500';
        emptyItem.textContent = i18n[currentLang].adminNoBookings;
        list.appendChild(emptyItem);
        return;
      }
      data.forEach((booking) => {
        const item = document.createElement('li');
        item.className = 'flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2';
        const dates = document.createElement('span');
        dates.className = 'text-xs font-semibold text-slate-700';
        dates.textContent = `${booking.check_in} → ${booking.check_out}`;
        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'shrink-0 rounded-md border border-red-200 px-2 py-1.5 text-[10px] font-bold text-red-700 hover:bg-red-50';
        removeButton.textContent = i18n[currentLang].adminBookingRemove;
        removeButton.addEventListener('click', () => removeAdminBooking(booking.check_in, booking.check_out));
        item.append(dates, removeButton);
        list.appendChild(item);
      });
    }

    function setAdminMessage(key, isError = false) {
      const message = document.getElementById('adminPanelMessage');
      message.textContent = i18n[currentLang][key];
      message.classList.toggle('text-red-700', isError);
      message.classList.toggle('text-slate-600', !isError);
    }

    function setAdminSignInMessage(text, isError = false) {
      const message = document.getElementById('adminSignInMessage');
      message.textContent = text;
      message.classList.toggle('text-red-700', isError);
      message.classList.toggle('text-slate-600', !isError);
    }

    async function addAdminBooking(event) {
      event.preventDefault();
      const checkIn = document.getElementById('adminCheckin').value;
      const checkOut = document.getElementById('adminCheckout').value;
      const today = bookingTodayISO();
      if (!parseBookingDate(checkIn) || !parseBookingDate(checkOut) || checkIn < today || checkOut <= checkIn) {
        setAdminMessage('adminBookingDateError', true);
        return;
      }
      if (isBookingRangeBooked(checkIn, checkOut)) {
        setAdminMessage('adminBookingConflict', true);
        return;
      }
      const { error } = await calendarClient
        .from('villa_bookings')
        .insert({ check_in: checkIn, check_out: checkOut });
      if (error) {
        setAdminMessage(
          error.code === '23P01' ? 'adminBookingConflict' : 'adminBookingSaveError',
          true
        );
        console.error('Unable to add confirmed booking as admin:', error.message);
        return;
      }
      document.getElementById('adminBookingForm').reset();
      setAdminMessage('adminBookingSaved');
      await loadCalendarBookings();
    }

    async function removeAdminBooking(checkIn, checkOut) {
      if (!window.confirm(i18n[currentLang].adminBookingRemoveConfirm)) return;
      const { error } = await calendarClient
        .from('villa_bookings')
        .delete()
        .eq('check_in', checkIn)
        .eq('check_out', checkOut);
      if (error) {
        setAdminMessage('adminBookingRemoveError', true);
        console.error('Unable to remove confirmed booking as admin:', error.message);
        return;
      }
      setAdminMessage('adminBookingRemoved');
      await loadCalendarBookings();
    }

    function initializeAvailabilityCalendar() {
      document.getElementById('calendarPrevMonth').addEventListener('click', () => {
        calendarViewDate = new Date(Date.UTC(calendarViewDate.getUTCFullYear(), calendarViewDate.getUTCMonth() - 1, 1));
        renderAvailabilityCalendar();
      });
      document.getElementById('calendarNextMonth').addEventListener('click', () => {
        calendarViewDate = new Date(Date.UTC(calendarViewDate.getUTCFullYear(), calendarViewDate.getUTCMonth() + 1, 1));
        renderAvailabilityCalendar();
      });
      document.getElementById('availabilityTab').addEventListener('click', () => showCalendarTab('availability'));
      document.getElementById('adminTab').addEventListener('click', () => showCalendarTab('admin'));
      document.getElementById('adminSignInForm').addEventListener('submit', async (event) => {
        event.preventDefault();
        setAdminSignInMessage(i18n[currentLang].calendarLoadingMessage);
        const { error } = await calendarClient.auth.signInWithPassword({
          email: document.getElementById('adminEmail').value.trim(),
          password: document.getElementById('adminPassword').value,
        });
        if (error) {
          setAdminSignInMessage(i18n[currentLang].adminSignInError, true);
          console.error('Admin sign-in failed:', error.message);
        } else {
          document.getElementById('adminPassword').value = '';
        }
      });
      document.getElementById('adminSignOutButton').addEventListener('click', async () => {
        const { error } = await calendarClient.auth.signOut();
        if (error) {
          setAdminMessage('adminSignOutError', true);
          console.error('Admin sign-out failed:', error.message);
        }
      });
      document.getElementById('adminBookingForm').addEventListener('submit', addAdminBooking);
      document.getElementById('adminCheckin').addEventListener('change', (event) => {
        const date = parseBookingDate(event.target.value);
        if (date !== null) {
          document.getElementById('adminCheckout').min =
            isoDateFromUtc(new Date(date + 86400000));
        }
      });
      document.getElementById('checkinDate').addEventListener('change', renderAvailabilityCalendar);
      document.getElementById('checkoutDate').addEventListener('change', renderAvailabilityCalendar);

      const config = window.VILLA_CALENDAR_CONFIG;
      if (!config?.supabaseUrl || !config?.supabaseAnonKey) {
        document.getElementById('calendarSetupLink').classList.remove('hidden');
        setCalendarMessage('calendarSetupMessage');
        setAdminSignInMessage(i18n[currentLang].calendarSetupMessage, true);
        return;
      }
      if (!window.supabase?.createClient) {
        document.getElementById('calendarSetupLink').classList.remove('hidden');
        setCalendarMessage('calendarSupabaseLibraryError', true);
        return;
      }

      let supabaseBaseUrl;
      try {
        supabaseBaseUrl = new URL(config.supabaseUrl).origin;
      } catch (error) {
        document.getElementById('calendarConnectionBadge').textContent =
          currentLang === 'fr' ? 'URL invalide' : 'Invalid URL';
        setCalendarMessage('calendarLoadError', true);
        console.error('Invalid Supabase project URL in calendar-config.js:', error);
        return;
      }

      try {
        calendarClient = window.supabase.createClient(supabaseBaseUrl, config.supabaseAnonKey);
      } catch (error) {
        document.getElementById('calendarConnectionBadge').textContent =
          currentLang === 'fr' ? 'Erreur de configuration' : 'Configuration error';
        setCalendarMessage('calendarLoadError', true);
        console.error('Unable to initialize Supabase calendar client:', error);
        return;
      }
      function showCalendarTab(tab) {
        const adminTab = document.getElementById('adminTab');
        const adminAvailable = calendarAdminAuthorized;
        const isAdmin = tab === 'admin' && adminAvailable;
        document.getElementById('calendarContent').classList.toggle('hidden', isAdmin || !calendarReady);
        document.getElementById('adminPanel').classList.toggle('hidden', !isAdmin);
        document.getElementById('availabilityTab').setAttribute('aria-selected', String(!isAdmin));
        adminTab.setAttribute('aria-selected', String(isAdmin));
        document.getElementById('availabilityTab').className = !isAdmin
          ? 'rounded-lg bg-ocean-900 px-3 py-2.5 text-xs font-bold text-white'
          : 'rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50';
        adminTab.className = adminAvailable && isAdmin
          ? 'rounded-lg bg-ocean-900 px-3 py-2.5 text-xs font-bold text-white'
          : `${adminAvailable ? '' : 'hidden '}rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50`;
        if (isAdmin) loadAdminBookings();
      }

      async function applyAdminSession(session) {
        const user = session?.user;
        const authorized = user?.email?.toLowerCase() === 'messan03@gmail.com'
          && user.app_metadata?.role === 'admin';
        if (user && !authorized) {
          calendarAdminAuthorized = false;
          document.getElementById('adminTab').classList.add('hidden');
          document.getElementById('adminSignIn').classList.remove('hidden');
          document.getElementById('calendarTabs').classList.add('hidden');
          showCalendarTab('availability');
          await calendarClient.auth.signOut();
          setAdminSignInMessage(i18n[currentLang].adminAccessDenied, true);
          return;
        }
        document.getElementById('adminTab').classList.toggle('hidden', !authorized);
        document.getElementById('adminSignIn').classList.toggle('hidden', authorized);
        document.getElementById('adminSignedInLabel').textContent = authorized ? user.email : '';
        calendarAdminAuthorized = authorized;
        if (authorized) {
          document.getElementById('calendarTabs').classList.remove('hidden');
          setAdminSignInMessage('');
          showCalendarTab('availability');
          window.setTimeout(loadAdminBookings, 0);
        } else {
          document.getElementById('calendarTabs').classList.add('hidden');
          showCalendarTab('availability');
          setAdminMessage('adminLoginRequired');
        }
      }

      calendarClient.auth.onAuthStateChange((_event, session) => {
        window.setTimeout(() => applyAdminSession(session), 0);
      });
      calendarClient.auth.getSession().then(({ data, error }) => {
        if (error) {
          setAdminSignInMessage(i18n[currentLang].adminSignInError, true);
          console.error('Unable to restore admin session:', error.message);
          return;
        }
        applyAdminSession(data.session);
      });

      loadCalendarBookings();
      calendarClient
        .channel('villa-booking-availability')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'villa_bookings' }, () => {
          loadCalendarBookings();
        })
        .subscribe((status) => {
          if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            console.warn('Live calendar updates are unavailable; refreshing availability periodically.');
            setCalendarMessage('calendarRefreshError', true);
          }
        });
      window.setInterval(loadCalendarBookings, 60000);
    }

    // Initialize video tour URL & error fallback
    function initVideoTour() {
      const srcEl = document.getElementById('villaVideoSource');
      const videoEl = document.getElementById('villaVideoPlayer');
      const youtubeEl = document.getElementById('villaYouTubePlayer');
      const fallback = document.getElementById('videoFallbackNotice');

      const youtubeId = getYouTubeVideoId(VIDEO_TOUR_URL);
      if (youtubeId && youtubeEl) {
        youtubeEl.classList.remove('hidden');
        videoEl?.classList.add('hidden');
        fallback?.classList.add('hidden');
        return;
      }

      if (srcEl) srcEl.src = VIDEO_TOUR_URL;

      if (videoEl) {
        videoEl.load();
        videoEl.addEventListener('error', () => {
          fallback?.classList.remove('hidden');
        });
        srcEl?.addEventListener('error', () => {
          fallback?.classList.remove('hidden');
        });
      }
    }

    function getYouTubeVideoId(videoUrl) {
      try {
        const url = new URL(videoUrl, window.location.href);
        const hostname = url.hostname.replace(/^www\./, '').replace(/^m\./, '');
        if (hostname === 'youtu.be') return url.pathname.slice(1).split('/')[0] || '';
        if (hostname !== 'youtube.com' && hostname !== 'youtube-nocookie.com') return '';
        if (url.pathname === '/watch') return url.searchParams.get('v') || '';
        const match = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/);
        return match ? match[1] : '';
      } catch {
        return '';
      }
    }

    // Toggle inline video player
    function toggleVideoPlayer() {
      const container = document.getElementById('inlineVideoContainer');
      const lbl = document.getElementById('btnToggleVideoLabel');
      const videoEl = document.getElementById('villaVideoPlayer');
      const youtubeEl = document.getElementById('villaYouTubePlayer');
      const dict = i18n[currentLang];
      if (!container) return;

      const isHidden = container.classList.contains('hidden');
      if (isHidden) {
        container.classList.remove('hidden');
        if (lbl) lbl.textContent = dict.videoHideBtn;
        if (youtubeEl && !youtubeEl.classList.contains('hidden')) {
          youtubeEl.src = `https://www.youtube-nocookie.com/embed/${getYouTubeVideoId(VIDEO_TOUR_URL)}?autoplay=1&rel=0`;
          return;
        }
        videoEl?.play().catch(() => {
          // Autoplay or missing local file fallback handled gracefully
        });
      } else {
        videoEl?.pause();
        if (youtubeEl && !youtubeEl.classList.contains('hidden')) youtubeEl.src = '';
        container.classList.add('hidden');
        if (lbl) lbl.textContent = dict.videoPlayBtn;
      }
    }

    // Copy video link
    function copyVideoLink() {
      let fullUrl = VIDEO_TOUR_URL;
      try {
        fullUrl = new URL(VIDEO_TOUR_URL, window.location.href).href;
      } catch (e) {
        fullUrl = VIDEO_TOUR_URL;
      }
      copyText(fullUrl, 'copyVideoToast');
    }

    // Build pre-filled WhatsApp booking message
    function sendWhatsAppBooking() {
      const checkin = document.getElementById('checkinDate').value;
      const checkout = document.getElementById('checkoutDate').value;
      const quote = getBookingQuote();
      const nights = quote.nights;
      const guests = document.getElementById('guestCount').value;
      const includeVideo = document.getElementById('includeVideoInQuote').checked;
      const paymentSelect = document.getElementById('paymentMethod');
      const paymentText = paymentSelect.options[paymentSelect.selectedIndex].text;

      if (quote.error) {
        document.getElementById('estimateError').textContent = quote.error;
        document.getElementById('estimateError').classList.remove('hidden');
        document.getElementById('estimateError').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const rateDescription = quote.ratePlan === 'monthly'
        ? `${formatCFA(BOOKING_RATES.monthly)} / nuit (${nights} ${nights === 1 ? 'nuit' : 'nuits'})`
        : quote.ratePlan === 'weekly'
          ? `${formatCFA(BOOKING_RATES.weekly)} / nuit (${nights} ${nights === 1 ? 'nuit' : 'nuits'})`
          : `${quote.weekdayNights} nuit(s) semaine × ${formatCFA(BOOKING_RATES.weekday)} + ${quote.weekendNights} nuit(s) week-end × ${formatCFA(BOOKING_RATES.weekend)}`;
      const pailloteDescription = !quote.pailloteSelected
        ? (currentLang === 'fr' ? 'Non' : 'No')
        : quote.pailloteMode === 'event'
          ? `${quote.pailloteDays} ${currentLang === 'fr' ? 'jour(s) de réception' : 'event day(s)'} — ${formatCFA(quote.pailloteFee)}`
          : `${currentLang === 'fr' ? 'Par séjour' : 'Per stay'} — ${formatCFA(quote.pailloteFee)}`;

      let msg = '';
      if (currentLang === 'fr') {
        msg = `Bonjour ! Je souhaite réserver en direct la *Villa Yovokomé (3 chambres)* à Kpogan, Lomé.\n\n` +
              `• *Arrivée :* ${checkin}\n` +
              `• *Départ :* ${checkout} (${nights} ${nights === 1 ? 'nuit' : 'nuits'})\n` +
              `• *Voyageurs :* ${guests}\n` +
              `• *Tarif hébergement :* ${rateDescription}\n` +
              `• *Forfait ménage :* ${formatCFA(quote.cleaningFee)}\n` +
              `• *Option Paillote + BBQ :* ${pailloteDescription}\n` +
              `• *Total estimé du séjour :* ${formatCFA(quote.stayTotal)}\n` +
              `• *Acompte de 50 % pour confirmer :* ${formatCFA(quote.bookingDeposit)}\n` +
              `• *Solde à l'arrivée :* ${formatCFA(quote.balanceAtCheckin)}\n` +
              `• *Caution remboursable à l'arrivée :* ${formatCFA(quote.securityDeposit)}\n` +
              `• *Total à régler à l'arrivée :* ${formatCFA(quote.arrivalTotal)}\n` +
              `• *Paiement de l'acompte :* ${paymentText}`;
        if (includeVideo) {
          msg += `\n• *Visite vidéo :* ${VIDEO_TOUR_URL}`;
        }
        msg += `\n\nMerci de confirmer la disponibilité et l'estimation.`;
      } else {
        msg = `Hello! I would like to book the *Villa Yovokomé (3 bedrooms)* in Kpogan, Lomé directly.\n\n` +
              `• *Check-in:* ${checkin}\n` +
              `• *Check-out:* ${checkout} (${nights} ${nights === 1 ? 'night' : 'nights'})\n` +
              `• *Guests:* ${guests}\n` +
              `• *Accommodation rate:* ${rateDescription}\n` +
              `• *Cleaning fee:* ${formatCFA(quote.cleaningFee)}\n` +
              `• *Paillote + BBQ add-on:* ${pailloteDescription}\n` +
              `• *Estimated stay total:* ${formatCFA(quote.stayTotal)}\n` +
              `• *50% booking deposit:* ${formatCFA(quote.bookingDeposit)}\n` +
              `• *Balance due at check-in:* ${formatCFA(quote.balanceAtCheckin)}\n` +
              `• *Refundable security deposit at check-in:* ${formatCFA(quote.securityDeposit)}\n` +
              `• *Total due at check-in:* ${formatCFA(quote.arrivalTotal)}\n` +
              `• *Deposit payment method:* ${paymentText}`;
        if (includeVideo) {
          msg += `\n• *Video tour:* ${VIDEO_TOUR_URL}`;
        }
        msg += `\n\nPlease confirm availability and this estimate.`;
      }

      const waUrl = new URL(bookingWhatsAppUrl);
      waUrl.searchParams.set('text', msg);
      window.open(waUrl.href, '_blank', 'noopener,noreferrer');
    }

    // Copy helper using execCommand fallback for iFrames
    function copyText(text, toastKey) {
      const el = document.createElement('textarea');
      el.value = text;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
        showToast(i18n[currentLang][toastKey] || 'Copied!');
      } catch (err) {
        showToast(text);
      }
      document.body.removeChild(el);
    }

    // Share page link
    function sharePage() {
      const url = window.location.href;
      if (navigator.share) {
        navigator.share({
          title: 'Séjour à Lomé — Villa Yovokomé',
          text: currentLang === 'fr'
            ? 'Villa 3 chambres à Kpogan, Lomé — Réservation directe sur WhatsApp'
            : '3-Bedroom Villa in Kpogan, Lomé — Book direct on WhatsApp',
          url: url
        }).catch(() => {});
      } else {
        copyText(url, 'copyLinkToast');
      }
    }

    // Toast notification helper
    let toastTimer;
    function showToast(message) {
      const toast = document.getElementById('toast');
      if (!toast) return;
      toast.textContent = message;
      toast.classList.remove('opacity-0', 'pointer-events-none');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'pointer-events-none');
      }, 2200);
    }

    // Initialize listeners on load
    document.addEventListener('DOMContentLoaded', () => {
      initVideoTour();
      initDefaultDates();
      initializeAvailabilityCalendar();
      ['checkinDate', 'checkoutDate', 'guestCount', 'includeVideoInQuote', 'paymentMethod', 'pailloteMode', 'pailloteDays'].forEach((id) => {
        document.getElementById(id)?.addEventListener('change', updateBookingQuote);
      });
      document.getElementById('checkinDate')?.addEventListener('input', updateBookingQuote);
      document.getElementById('checkoutDate')?.addEventListener('input', updateBookingQuote);
      document.getElementById('pailloteToggle')?.addEventListener('change', () => {
        document.getElementById('pailloteOptions').classList.toggle(
          'hidden',
          !document.getElementById('pailloteToggle').checked
        );
        updateBookingQuote();
      });
      document.getElementById('pailloteMode')?.addEventListener('change', () => {
        document.getElementById('pailloteDaysField').classList.toggle(
          'hidden',
          document.getElementById('pailloteMode').value !== 'event'
        );
        updateBookingQuote();
      });
      updateBookingQuote();
    });
