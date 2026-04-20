import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-client-auth-modal',
  standalone: false,
  templateUrl: './client-auth-modal.component.html',
  styleUrls: ['./client-auth-modal.component.scss'],
})
export class ClientAuthModalComponent {
  constructor(private modalCtrl: ModalController) {}

  dismiss(): void {
    this.modalCtrl.dismiss();
  }

  goToLogin(): void {
    this.modalCtrl.dismiss({ action: 'login' });
  }

  goToRegister(): void {
    this.modalCtrl.dismiss({ action: 'register' });
  }
}
