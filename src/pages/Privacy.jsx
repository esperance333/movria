export default function Privacy() {
  return (
    <div className="legal-page">
      <h1>Politique de Confidentialité</h1>
      <p className="legal-date">Dernière mise à jour : 1er juillet 2026 · Conforme RGPD (Règlement UE 2016/679)</p>

      <h2>1. Responsable du traitement</h2>
      <p><strong>Movria</strong>, micro-entreprise enregistrée en France.<br />
      Email DPO : <a href="mailto:rgpd@movria.fr">rgpd@movria.fr</a><br />
      Adresse : disponible sur demande via contact@movria.fr</p>

      <h2>2. Données collectées et finalités</h2>
      <h3>2.1 Données des clients (mandataires)</h3>
      <ul>
        <li><strong>Données d'identification</strong> : nom, prénom, email, téléphone — pour la création de compte et la facturation</li>
        <li><strong>Données de paiement</strong> : traitées exclusivement par Stripe (PCI-DSS). Movria ne conserve aucun numéro de carte.</li>
        <li><strong>Données de configuration</strong> : informations renseignées dans le questionnaire d'onboarding (spécialités, zone géographique, ton de communication) — pour personnaliser le service</li>
        <li><strong>Données d'utilisation</strong> : statistiques d'usage, logs de connexion — pour améliorer le service</li>
      </ul>
      <h3>2.2 Données des prospects (leads des clients)</h3>
      <p>Movria traite les données des prospects de ses clients en qualité de <strong>sous-traitant</strong>. Le client (mandataire) reste responsable de traitement pour ces données. Ces données incluent : nom, prénom, email, téléphone, message, budget, bien recherché.</p>
      <p>Ces données sont <strong>stockées dans la base de données propre à chaque client</strong>, hébergée en Europe (Supabase — datacenter EU). Movria ne les utilise pas à d'autres fins que la fourniture du service.</p>

      <h2>3. Base légale des traitements</h2>
      <ul>
        <li>Exécution du contrat : traitement des données clients pour fournir le service</li>
        <li>Intérêt légitime : amélioration du service, sécurité</li>
        <li>Obligation légale : facturation, comptabilité</li>
        <li>Consentement : cookies non essentiels (voir section 7)</li>
      </ul>

      <h2>4. Durée de conservation</h2>
      <ul>
        <li>Données clients actifs : pendant la durée de l'abonnement + 3 ans</li>
        <li>Données de facturation : 10 ans (obligation comptable)</li>
        <li>Données prospects : 12 mois après le dernier contact, sauf demande de suppression</li>
        <li>Logs techniques : 6 mois</li>
      </ul>

      <h2>5. Sous-traitants et destinataires</h2>
      <p>Movria fait appel aux sous-traitants suivants, tous conformes au RGPD :</p>
      <ul>
        <li><strong>Stripe</strong> (paiement) — <a href="https://stripe.com/privacy" target="_blank" rel="noreferrer">politique de confidentialité</a></li>
        <li><strong>Supabase</strong> (base de données, hébergement EU) — <a href="https://supabase.com/privacy" target="_blank" rel="noreferrer">politique de confidentialité</a></li>
        <li><strong>Anthropic</strong> (IA de qualification) — les données envoyées à l'API ne sont pas utilisées pour l'entraînement des modèles (<a href="https://www.anthropic.com/privacy" target="_blank" rel="noreferrer">politique Anthropic</a>)</li>
        <li><strong>Resend</strong> (emails transactionnels)</li>
        <li><strong>Twilio / 360dialog</strong> (notifications WhatsApp/SMS)</li>
        <li><strong>Vercel</strong> (hébergement frontend, serveurs US et EU)</li>
      </ul>

      <h2>6. Vos droits</h2>
      <p>Conformément au RGPD, vous disposez des droits suivants :</p>
      <ul>
        <li><strong>Droit d'accès</strong> : obtenir une copie de vos données</li>
        <li><strong>Droit de rectification</strong> : corriger vos données inexactes</li>
        <li><strong>Droit à l'effacement</strong> : demander la suppression de vos données</li>
        <li><strong>Droit à la portabilité</strong> : recevoir vos données dans un format structuré</li>
        <li><strong>Droit d'opposition</strong> : vous opposer à certains traitements</li>
        <li><strong>Droit à la limitation</strong> : restreindre le traitement de vos données</li>
      </ul>
      <p>Pour exercer vos droits : <a href="mailto:rgpd@movria.fr">rgpd@movria.fr</a>. Réponse sous 30 jours. Vous pouvez également introduire une réclamation auprès de la <a href="https://www.cnil.fr" target="_blank" rel="noreferrer">CNIL</a>.</p>

      <h2>7. Cookies</h2>
      <p>Movria utilise des cookies pour :</p>
      <ul>
        <li><strong>Cookies essentiels</strong> : authentification, préférences — pas de consentement requis</li>
        <li><strong>Cookies analytiques</strong> : mesure d'audience anonymisée — consentement requis</li>
        <li><strong>Cookies marketing</strong> : personnalisation — consentement requis</li>
      </ul>
      <p>Vous pouvez gérer vos préférences via le bandeau cookies affiché à votre première visite ou en vous rendant dans les paramètres de votre navigateur.</p>

      <h2>8. Sécurité</h2>
      <p>Movria met en œuvre les mesures techniques et organisationnelles appropriées : chiffrement TLS en transit, chiffrement au repos pour les données sensibles, accès restreints par rôle, sauvegardes quotidiennes chiffrées.</p>

      <h2>9. Modification de la politique</h2>
      <p>La présente politique peut être modifiée. En cas de modification substantielle, les clients seront notifiés par email 30 jours avant l'entrée en vigueur. La poursuite de l'utilisation du service après notification vaut acceptation.</p>

      <p>Contact : <a href="mailto:rgpd@movria.fr">rgpd@movria.fr</a></p>
    </div>
  )
}
