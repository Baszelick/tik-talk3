import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ImgUrlPipe } from '../../pipes/img-url.pipe';
import { Profile } from '@tt/data-access';

@Component({
  selector: 'app-avatar-circle',
  imports: [ImgUrlPipe],
  templateUrl: './avatar-circle.component.html',
  styleUrl: './avatar-circle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AvatarCircleComponent {
  profile = input<Profile>();
  avatarUrl = input<string | null>();
}
