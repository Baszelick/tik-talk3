import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
} from '@angular/core';
import { Profile } from '@tt/data-access';
import { ImgUrlPipe } from '@tt/common-ui';
import {Router} from '@angular/router';

@Component({
  selector: 'app-profile-card',
  imports: [ImgUrlPipe],
  templateUrl: './profile-card.component.html',
  styleUrl: './profile-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileCardComponent {

  router = inject(Router);
  @Input() profile!: Profile;

  async sendMessage(userId: number) {
    await this.router.navigate(['/chats', 'new'], {queryParams: {userId: userId}})
  }
}
