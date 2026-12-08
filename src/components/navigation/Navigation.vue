<template>
  <header class="site-header" :class="{ 'is-scrolled': isScrolled || !isHome }">
    <div class="site-header__inner">
      <router-link to="/" class="site-header__logo" :class="{ 'is-visible': isScrolled || !isHome }" aria-label="Zur Startseite">
        <img src="@/assets/images/BilderLars/1548x1026.png" alt="The Guitar Hearts Project" />
      </router-link>

      <nav class="site-header__actions" aria-label="Hauptaktionen" ref="actions">
        <button type="button" class="ghp-btn ghp-btn--light" :aria-expanded="activePanel === 'apply'" aria-controls="panel-apply" @click="toggle('apply')">
          Bewerben
        </button>
        <button type="button" class="ghp-btn" :aria-expanded="activePanel === 'donate'" aria-controls="panel-donate" @click="toggle('donate')">
          Spenden
        </button>

        <Transition name="panel">
          <div v-if="activePanel === 'apply'" id="panel-apply" class="panel" role="dialog" aria-labelledby="panel-apply-title">
            <button type="button" class="panel__close" aria-label="Schließen" @click="close"><font-awesome-icon icon="xmark" /></button>
            <span class="ghp-eyebrow">Instrument gesucht?</span>
            <h2 id="panel-apply-title" class="panel__title">Bewirb dich bei uns</h2>
            <p>
              Erzähl uns von deiner Leidenschaft zur Musik und warum genau du eines unserer Instrumente bekommen solltest.
              Alle Vereinsmitglieder entscheiden gemeinsam über die Vergabe.
            </p>
            <a class="ghp-btn panel__cta" :href="`mailto:${contactEmail}?subject=${encodeURIComponent('Bewerbung für ein Instrument')}`">
              <font-awesome-icon icon="envelope" /> Nachricht schreiben
            </a>
            <p class="panel__hint">oder direkt an <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a></p>
          </div>
        </Transition>

        <Transition name="panel">
          <div v-if="activePanel === 'donate'" id="panel-donate" class="panel" role="dialog" aria-labelledby="panel-donate-title">
            <button type="button" class="panel__close" aria-label="Schließen" @click="close"><font-awesome-icon icon="xmark" /></button>
            <span class="ghp-eyebrow">Spendenkonto</span>
            <h2 id="panel-donate-title" class="panel__title"><span class="first-word">Unterstütze</span> uns mit deiner Spende!</h2>
            <dl class="bank">
              <dt>Kontoinhaber</dt>
              <dd>{{ bankAccount.holder }}</dd>
              <dt>IBAN</dt>
              <dd class="bank__iban">
                <span>{{ formattedIban }}</span>
                <button type="button" class="bank__copy" @click="copyIban" :aria-label="copied ? 'IBAN kopiert' : 'IBAN kopieren'">
                  <font-awesome-icon :icon="copied ? 'check' : 'copy'" />
                  {{ copied ? 'Kopiert' : 'Kopieren' }}
                </button>
              </dd>
              <dt>Bank</dt>
              <dd>{{ bankAccount.bank }}</dd>
            </dl>
            <p class="panel__hint">
              Spendenquittungen können über die E-Mail-Adresse
              <a :href="`mailto:${bankAccount.receiptEmail}`">{{ bankAccount.receiptEmail }}</a> angefordert werden.
            </p>
          </div>
        </Transition>
      </nav>
    </div>
  </header>
</template>

<script>
import { bankAccount, contactEmail, formatIban } from "@/config/site";
import { OPEN_PANEL_EVENT } from "@/config/panels";

export default {
  name: "Navigation",
  data() {
    return {
      activePanel: null,
      isScrolled: false,
      copied: false,
      bankAccount,
      contactEmail
    }
  },
  computed: {
    isHome() {
      return this.$route.name === 'Home';
    },
    formattedIban() {
      return formatIban(bankAccount.iban);
    }
  },
  watch: {
    $route() {
      this.close();
    }
  },
  mounted() {
    this.onScroll();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    document.addEventListener('keydown', this.onKeydown);
    document.addEventListener('click', this.onOutsideClick);
    window.addEventListener(OPEN_PANEL_EVENT, this.onOpenPanel);
  },
  unmounted() {
    window.removeEventListener('scroll', this.onScroll);
    document.removeEventListener('keydown', this.onKeydown);
    document.removeEventListener('click', this.onOutsideClick);
    window.removeEventListener(OPEN_PANEL_EVENT, this.onOpenPanel);
  },
  methods: {
    toggle(panel) {
      this.activePanel = this.activePanel === panel ? null : panel;
      this.copied = false;
    },
    onOpenPanel(event) {
      // der auslösende Klick darf das Panel nicht gleich wieder über onOutsideClick schließen
      setTimeout(() => {
        this.activePanel = event.detail;
        this.copied = false;
      });
    },
    close() {
      this.activePanel = null;
    },
    onScroll() {
      this.isScrolled = window.scrollY > 80;
    },
    onKeydown(event) {
      if (event.key === 'Escape') this.close();
    },
    onOutsideClick(event) {
      if (this.activePanel && this.$refs.actions && !this.$refs.actions.contains(event.target)) this.close();
    },
    async copyIban() {
      try {
        await navigator.clipboard.writeText(bankAccount.iban);
        this.copied = true;
        setTimeout(() => { this.copied = false; }, 2500);
      } catch {
        // Zwischenablage nicht verfügbar (z. B. ohne HTTPS) – IBAN bleibt markierbar
      }
    }
  }
}
</script>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 1030;
  transition: background-color .3s ease, box-shadow .3s ease, backdrop-filter .3s ease;
}
.site-header.is-scrolled {
  background-color: rgba(255, 255, 255, .88);
  backdrop-filter: saturate(160%) blur(10px);
  -webkit-backdrop-filter: saturate(160%) blur(10px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, .06), 0 6px 20px rgba(0, 0, 0, .06);
}
.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: calc(var(--ghp-container) + 2 * var(--ghp-gutter));
  margin-inline: auto;
  padding: .75rem var(--ghp-gutter);
}
.site-header__logo {
  display: block;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-6px);
  transition: opacity .3s ease, transform .3s ease;
}
.site-header__logo.is-visible {
  opacity: 1;
  pointer-events: auto;
  transform: none;
}
.site-header__logo img {
  height: 2.75rem;
  width: auto;
  display: block;
}
.site-header__actions {
  position: relative;
  display: flex;
  gap: .75rem;
}
.ghp-btn {
  font-size: .95rem;
  box-shadow: 0 4px 14px rgba(0, 0, 0, .18);
}
.ghp-btn--light {
  background: #fff;
  border-color: #fff;
  color: var(--ghp-red);
}
.ghp-btn--light:hover,
.ghp-btn--light[aria-expanded="true"] {
  background: var(--ghp-red-soft);
  border-color: var(--ghp-red-soft);
  color: var(--ghp-red-dark);
}
.is-scrolled .ghp-btn--light {
  border-color: var(--ghp-red);
}

/* --- Panels -------------------------------------------------------------- */
.panel {
  position: absolute;
  top: calc(100% + .75rem);
  right: 0;
  width: min(26rem, calc(100vw - 2 * var(--ghp-gutter)));
  padding: 1.75rem;
  background: #fff;
  border-radius: var(--ghp-radius);
  border-top: 4px solid var(--ghp-red);
  box-shadow: 0 24px 60px rgba(0, 0, 0, .22);
  text-align: left;
  color: var(--ghp-text);
}
.panel p {
  margin-bottom: 1rem;
}
.panel__title {
  font-size: 1.4rem;
  margin: 0 2rem 1rem 0;
}
.panel__close {
  position: absolute;
  top: .9rem;
  right: .9rem;
  width: 2.25rem;
  height: 2.25rem;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ghp-muted);
  font-size: 1.1rem;
  cursor: pointer;
}
.panel__close:hover {
  background: var(--ghp-surface-alt);
  color: var(--ghp-ink);
}
.panel__cta {
  width: 100%;
  margin-bottom: .75rem;
  box-shadow: none;
}
.panel__hint {
  font-size: .85rem;
  color: var(--ghp-muted);
  margin: 0 !important;
}
.bank {
  margin: 0 0 1.25rem;
  padding: 1rem 1.1rem;
  background: var(--ghp-surface-alt);
  border-radius: var(--ghp-radius-sm);
}
.bank dt {
  font-weight: 600;
  font-size: .72rem;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--ghp-muted);
}
.bank dd {
  margin: 0 0 .7rem;
  color: var(--ghp-ink);
}
.bank dd:last-child {
  margin-bottom: 0;
}
.bank__iban {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .25rem .75rem;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  font-size: 1.05rem;
  white-space: nowrap;
}
.bank__copy {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  border: 1px solid var(--ghp-border);
  background: #fff;
  border-radius: 999px;
  padding: .15rem .65rem;
  font-size: .75rem;
  font-weight: 600;
  color: var(--ghp-red);
  cursor: pointer;
}
.bank__copy:hover {
  border-color: var(--ghp-red);
}

.panel-enter-active,
.panel-leave-active {
  transition: opacity .2s ease, transform .2s ease;
}
.panel-enter-from,
.panel-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 575.98px) {
  .site-header__logo img {
    height: 2.25rem;
  }
  .ghp-btn {
    padding: .55em 1.1em;
  }
  .panel {
    position: fixed;
    top: 4.25rem;
    left: var(--ghp-gutter);
    right: var(--ghp-gutter);
    width: auto;
    max-height: calc(100dvh - 5.5rem);
    overflow-y: auto;
  }
}
</style>
