<template>
  <div class="navigation">
    <nav class="navbar navbar-expand-lg navbar-light">
      <div class="container-fluid">

        <div class="sidebar-buttons">
          <ul class="navbar-nav">
            <li @click="handleToggle('apply')" class="nav-item">
              Bewerben
            </li>
            <li @click="handleToggle('donate')" class="nav-item">
              Spenden
            </li>
          </ul>
        </div>

        <Transition name="content-fade">
          <div v-if="applyIsActive" class="sidebar-content">
            <div class="content">
              <h2>Bewerben</h2>
              <div class="content-text">
                Du möchtest dich für ein Instrument bewerben?<br>
                Dann schreib uns einfach eine Nachricht an <a href="mailto:vorstand@guitarheartsproject.de">vorstand@guitarheartsproject.de</a>
              </div>
            </div>
          </div>
        </Transition>
        <Transition name="content-fade">
          <div v-if="donateIsActive" class="sidebar-content">
            <div class="content">
              <h2><span class="highlight">Unterstütze</span> uns mit deiner Spende!</h2>

              <h3>Spendenkonto</h3>

              <h4>The Guitar Hearts Project e.V</h4>
              <h4>IBAN: DE81510500150688153089</h4>
              <h4>Nassauische Sparkasse</h4>
              <br>
              <div class="dontate-description">
                Spendenquittungen können über die E-Mail Adresse guitarheartsproject@outlook.de angefordert werden.
              </div>
            </div>
          </div>
        </Transition>

      </div>
    </nav>
  </div>
</template>

<script>
export default {
  name: "Navigation",
  data() {
    return {
      applyIsActive: false,
      donateIsActive: false
    }
  },
  methods: {
    handleToggle(value) {
      if (value === 'apply') {
        this.applyIsActive = !this.applyIsActive;
        if (this.donateIsActive) {
          this.donateIsActive = false;
        }
      }

      if (value === 'donate') {
        this.donateIsActive = !this.donateIsActive;
        if (this.applyIsActive) {
          this.applyIsActive = false;
        }
      }
    }
  }
}
</script>

<style scoped>
  .navbar {
    width: 100%;
    background-color: transparent;
  }
  .navbar .container-fluid {
    justify-content: flex-end;
  }
  #navbarSupportedContent {
    justify-content: flex-end;
  }
  .nav-link {
    font-size: 20px;
    font-weight: bold;
    margin-top: auto;
    margin-bottom: auto;
  }
  .navbar-nav {
    margin-right: 5vw;
  }
  .navigation {
    position: fixed;
    z-index: 1000;
    width:100%;
  }
  .nav-item {
    padding: 10px;
    cursor: pointer;
  }

  .sidebar-buttons li {
    margin: 15px;
    font-weight: bold;
    font-size: 20px;
    color: #fff;
    background-color: #a21d21;
    padding: 10px;
    border-radius: 5px;
  }

  .sidebar-content {
    width: 40vw;
    height: 65vh;
    background-color: #fff;
    position: fixed;
    right: 0;
    top: 80px;
    border-radius: 5px;
    border: 2px solid #a21d21;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 15px;
    animation: sidebar 0.3s 1;
  }

  @keyframes sidebar {
    0% {height: 0}
    100% {height: 65vh}
  }

  .sidebar-content h2 {
    font-weight: bold;
    color: #a21d21;
    text-align: left;
  }

  .sidebar-content h3 {
    font-weight: bold;
    margin-top: 30px;
    margin-bottom: 20px;
  }

  .sidebar-content .content-text {
    text-align: left;
    margin-bottom: 30px;
  }

  .sidebar-content .contact-form {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .sidebar-content .contact-form input {
    margin-bottom: 10px;
  }

  .btn {
    font-weight: bold;
    border-radius: 5px;
    border: none;
    margin-top: 20px;
  }

  .btn-primary {
    padding: 15px 40px;
    font-size: 16px;
    background-color: #a21d21;
  }

  .dontate-description {
    text-align: left;
    margin-top: 40px;
  }

  .btn-primary:focus, .btn-primary:active {
    background-color: #a21d21;
    border-color: #a21d21;
    box-shadow: none;
  }

  /*mobile*/
  @media only screen and (max-width: 992px) {
    .navbar-nav {
      flex-direction: row;
    }

    .sidebar-content {
      width: 100vw;
      height: 100vh;
    }
  }
  .spinner-overlay {
    position: fixed;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    background-color: #000;
    opacity: .4;
    z-index: 10000;
  }
  .spinner-contact-mail {
    position: fixed;
    width:150px;
    height:150px;
    top: 40%;
    left: 50%;
    background-color: #fff;
    z-index:51000;
  }

  .spinner-icon {
    font-size: 50px;
    color: #a21d21;
    margin-top: 30%;
    animation: loader 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
  }
  @keyframes loader {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
  .hidden {
    display: none;
  }
</style>