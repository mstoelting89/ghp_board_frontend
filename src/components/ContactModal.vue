<template>
  <div class="modal fade" id="contact" tabindex="-1" aria-labelledby="contact" aria-hidden="true">
    <MessageModal
        :showModalValue=showModalValue
        :message=modalMessage
        :error=errorValue
        :success=successValue
    />

    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Kontakt</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <div class="sidebar-content">
            <div class="content-text">
              Hier kannst du uns kontaktieren:<br>
            </div>
            <div class="contact-form">
              <input class="form-control" placeholder="Name" v-model="lastName">
              <input class="form-control" placeholder="Vorname" v-model="firstName">
              <input class="form-control" placeholder="E-Mail Adresse" v-model="email">
              <textarea class="form-control" placeholder="Nachricht" cols="30" rows="8" v-model="contactText"></textarea>
              <button class="btn btn-primary" @click="sendContactMessage" data-bs-dismiss="modal">Absenden</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script>
import MessageModal from "@/components/MessageModal.vue";

// Ohne Backend wird die Nachricht über das Mailprogramm des Besuchers verschickt.
const CONTACT_EMAIL = 'vorstand@guitarheartsproject.de';

export default {
  name: "ContactModal",
  components: {MessageModal},
  data() {
    return {
      firstName: '',
      lastName: '',
      email: '',
      contactText: '',
      showModalValue: false,
      modalMessage: '',
      errorValue: false,
      successValue: false
    }
  },
  methods: {
    sendContactMessage() {
      if (this.firstName !== '' && this.lastName !== '' && this.email !== '' && this.contactText !== '') {
        const subject = `Kontaktanfrage von ${this.firstName} ${this.lastName}`;
        const body = `${this.contactText}

--
${this.firstName} ${this.lastName}
${this.email}`;
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        this.showMessage('Dein E-Mail-Programm wurde mit deiner Nachricht geöffnet.', false);
      } else {
        this.showMessage('Bitte fülle alle Felder aus', true);
      }
    },
    showMessage(message, isError) {
      this.showModalValue = true;
      this.modalMessage = message;
      this.errorValue = isError;
      this.successValue = !isError;

      setTimeout(() => {
        this.showModalValue = false;
      }, 3000);
    }
  }
}
</script>

<style scoped>
#contact {
  color: #000;
}
.modal-dialog {
  min-width: 45vw;
}
.modal-content {
  min-height: 70vh;
}
.btn-close {
  background-color: transparent;
  border: none;
}
.btn {
  font-weight: bold;
  border-radius: 5px;
  border: none;
  padding: 15px 40px;
}
.btn-secondary {
  padding: 15px 40px;
  font-size: 16px;
  background-color: #a21d21;
}

.btn-default {
  border: 1px solid #a21d21;
}

.btn-primary {
  padding: 15px 40px;
  font-size: 16px;
  background-color: #a21d21;
}
.modal-header h5 {
  color: #000;
}
.form-control {
  margin-bottom: 20px;
}
.contact-form {
  display: flex;
  flex-direction: column;
}
.content-text {
  color:#000;
  margin-bottom: 20px;
  display: flex;
  align-content: flex-start;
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
.spinner {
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