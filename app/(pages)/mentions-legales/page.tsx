import Link from 'next/link'

import MatomoOptOut from '@component/consent/MatomoOptOut'
import Reveal from '@component/home/Reveal'
import Layout from '@component/Layout'
import { RouteLink, getCanonicalUrl } from '@lib/router'
import { breadcrumbJsonLd, serializeJsonLd } from '@util/seo-generators'

export const metadata = {
  title: 'Mentions légales | inRage',
  description:
    'Mentions légales du site inrage.fr, édité par inRage SARL, Pascal Gault, développeur web freelance à La Rochelle.',
  alternates: {
    canonical: getCanonicalUrl(RouteLink.legals),
  },
}

const SECTIONS = [
  { id: 'editeur', title: 'Éditeur du site' },
  { id: 'droits', title: 'Droits d’auteur' },
  { id: 'utilisation', title: 'Conditions d’utilisation' },
  { id: 'remarques', title: 'Remarques' },
  { id: 'donnees', title: 'Données personnelles' },
  { id: 'cookies', title: 'Cookies et mesure d’audience' },
  { id: 'hebergement', title: 'Hébergement' },
]

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 leading-7 text-white/85">{children}</div>
    </section>
  )
}

export default function Legals() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbJsonLd([
        { name: 'Mentions légales', item: getCanonicalUrl(RouteLink.legals) },
      ]),
    ],
  }

  return (
    <Layout
      hero={
        <section className="home-oblique relative isolate -mt-22 overflow-hidden pt-22 pb-16 md:pb-20">
          <div className="home-beam top-[30%] -left-[20%]" aria-hidden />
          <div className="container pt-6 md:pt-12">
            <Reveal>
              <h1 className="text-4xl font-bold tracking-tight text-balance text-white md:text-6xl">
                Mentions légales
              </h1>
            </Reveal>
            <Reveal i={1}>
              <p className="mt-6 max-w-[58ch] text-lg leading-8 text-(--home-muted)">
                Qui édite inrage.fr, où il est hébergé, ce que vous pouvez en
                faire, ce que deviennent vos données et comment son audience est
                mesurée.
              </p>
            </Reveal>
          </div>
        </section>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="container pt-4 pb-20 md:pb-28 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="mb-12 lg:mb-0">
          <nav aria-label="Sections" className="lg:sticky lg:top-28">
            <p className="text-sm font-medium text-white">Sur cette page</p>
            <ol className="mt-4 space-y-2 border-l border-white/10">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm leading-6 text-(--home-muted) transition-colors hover:border-(--home-orange) hover:text-white"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="max-w-[68ch] space-y-14">
          <Section id="editeur" title="Éditeur du site">
            <p>
              inRage SARL au capital de 1 000 €, représentée par Pascal Gault
              <br />
              Siège : 10-14 rue Jean Perrin, 17000 La Rochelle
              <br />
              RCS La Rochelle 813 430 592, Siret 813 430 592 00010
              <br />
              TVA intracommunautaire FR29 813 430 592
              <br />
              Courriel : contact(at)inrage.fr, téléphone :{' '}
              <a href="tel:0682963889" className="home-link">
                06 82 96 38 89
              </a>
            </p>
            <p>Directeur de la publication : Pascal Gault.</p>
            <p>Ce site a été conçu, créé et développé par Pascal Gault.</p>
          </Section>

          <Section id="droits" title="Droits d’auteur">
            <p>
              Le présent site constitue une œuvre de l’esprit au sens des
              articles L 111-1 et suivants du Code de la propriété
              intellectuelle. Pascal Gault bénéficie, en sa qualité d’auteur, de
              la protection et des droits réservés par la loi et ne concède
              aucune licence ni aucun autre droit que celui de consulter le
              site. Les noms et marques cités appartiennent à leurs
              propriétaires respectifs.
            </p>
          </Section>

          <Section id="utilisation" title="Conditions d’utilisation">
            <p>
              L’utilisation de ce site est réservée à un usage strictement
              personnel et privé. Toute reproduction ou représentation,
              partielle ou totale, à d’autres fins et sur quelque support que ce
              soit est interdite sans l’autorisation expresse et préalable de
              Pascal Gault. Le non-respect de cette interdiction constitue une
              contrefaçon pouvant engager la responsabilité civile et pénale du
              contrefacteur.
            </p>
          </Section>

          <Section id="remarques" title="Remarques">
            <p>
              Les informations publiées sur ce site sont fournies à titre
              indicatif et ne sont pas contractuelles. Malgré le soin apporté à
              leur rédaction, Pascal Gault ne peut garantir que le site soit
              exempt d’inexactitude, d’erreur, d’omission ou d’indisponibilité,
              et peut à tout moment et sans préavis modifier les services qui y
              sont décrits.
            </p>
          </Section>

          <Section id="donnees" title="Données personnelles">
            <p>
              inRage SARL est responsable des données que vous lui transmettez
              par le formulaire de contact, la demande d’audit gratuit et le
              chat.
            </p>
            <p>
              Les deux formulaires recueillent votre nom, votre adresse e-mail,
              votre téléphone, votre message et, pour l’audit, l’adresse de
              votre site. À l’envoi, le serveur lit aussi votre adresse IP,
              votre navigateur et la page d’où vous écrivez, pour filtrer le
              spam.
            </p>
            <p>
              Ces données servent à répondre à votre demande, puis à préparer un
              audit ou un devis si vous le souhaitez. Ce traitement repose sur
              les mesures précontractuelles prises à votre demande (article
              6.1.b du RGPD). Le filtrage du spam repose sur l’intérêt légitime
              d’inRage à protéger sa messagerie (article 6.1.f).
            </p>
            <p>
              Seul Pascal Gault lit vos messages, et aucune donnée n’est vendue
              ni cédée. Trois prestataires interviennent dans l’envoi :
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Mailjet (Sinch), qui achemine le message jusqu’à la messagerie
                d’inRage, sur des serveurs situés dans l’Union européenne ;
              </li>
              <li>
                Akismet (Automattic, États-Unis), qui reçoit votre nom, votre
                e-mail, votre message, votre adresse IP et votre navigateur pour
                détecter le spam ;
              </li>
              <li>
                Slack (Salesforce, États-Unis), qui affiche une notification de
                la demande.
              </li>
            </ul>
            <p>
              Les transferts vers les États-Unis sont encadrés par le Data
              Privacy Framework UE-États-Unis, auquel Automattic et Salesforce
              ont adhéré.
            </p>
            <p>
              Le chat tourne sur un Chatwoot installé sur les serveurs d’inRage.
              Vos messages et l’adresse e-mail que vous y laissez y restent. Il
              dépose un cookie technique pour retrouver votre conversation d’une
              page à l’autre. Les erreurs techniques du site partent vers un
              Sentry, lui aussi hébergé par inRage, sans adresse IP ni cookie.
            </p>
            <p>
              Une demande qui ne débouche pas sur un contrat est supprimée un an
              après le dernier échange. Si elle aboutit, elle rejoint le dossier
              client et suit les durées de conservation légales.
            </p>
            <p>
              Vous pouvez accéder à vos données, les faire corriger ou effacer,
              en limiter l’usage, vous opposer à leur traitement ou en demander
              une copie portable. Écrivez à contact(at)inrage.fr, vous aurez une
              réponse sous un mois au plus. Si elle ne vous satisfait pas, vous
              pouvez adresser une réclamation à la{' '}
              <a
                href="https://www.cnil.fr/fr/plaintes"
                target="_blank"
                rel="noreferrer"
                className="home-link"
              >
                CNIL
              </a>
              .
            </p>
          </Section>

          <Section id="cookies" title="Cookies et mesure d’audience">
            <p>
              Ce site mesure son audience avec Matomo, un outil libre installé
              sur les serveurs d’inRage. Pour chaque visite, Matomo enregistre
              les pages consultées, la provenance, le type d’appareil, une ville
              approximative déduite de l’adresse IP, puis cette adresse une fois
              ses deux derniers octets masqués. Il ne dépose aucun cookie et ses
              données ne sont transmises à aucun tiers. Cette mesure ne dépend
              pas du bandeau : le signal « Ne pas me pister » de votre
              navigateur est respecté, et vous pouvez vous y opposer ici.
            </p>
            <MatomoOptOut />
            <p>
              Avec votre accord, donné dans le bandeau affiché à la première
              visite, le site utilise aussi Google Tag Manager et Google
              Analytics 4, qui déposent des cookies. Sans accord, seuls des
              signaux anonymes, sans cookie ni identifiant, sont envoyés à
              Google (mode consentement).
            </p>
            <p>
              Votre choix est conservé treize mois sur votre navigateur et peut
              être modifié à tout moment depuis le lien « Gérer les cookies » en
              pied de page.
            </p>
          </Section>

          <Section id="hebergement" title="Hébergement">
            <p>
              Le site inrage.fr est hébergé par inRage SARL (coordonnées
              ci-dessus) sur ses propres serveurs, installés dans une baie du
              centre de données OVHcloud de Gravelines (Nord, France). Les
              données du site ne quittent pas la France.
            </p>
            <p>
              OVH SAS, 2 rue Kellermann, 59100 Roubaix, France, téléphone +33 9
              72 10 10 07,{' '}
              <a
                href="https://www.ovhcloud.com/fr/"
                target="_blank"
                rel="noreferrer"
                className="home-link"
              >
                www.ovhcloud.com
              </a>
              . Le détail de l’infrastructure est décrit sur la page{' '}
              <Link
                href={RouteLink.hostingInfrastructure}
                className="home-link"
              >
                infrastructure d’inrage.cloud
              </Link>
              .
            </p>
          </Section>
        </div>
      </div>
    </Layout>
  )
}
