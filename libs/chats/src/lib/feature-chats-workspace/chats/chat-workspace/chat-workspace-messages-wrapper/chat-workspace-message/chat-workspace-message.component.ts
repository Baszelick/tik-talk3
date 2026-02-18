import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  input,
} from '@angular/core';
import { Messages } from "@tt/data-access";
import { AvatarCircleComponent, TimeAgoPipe } from '@tt/common-ui';

@Component({
  selector: 'app-chat-workspace-message',
  imports: [AvatarCircleComponent, TimeAgoPipe],
  templateUrl: './chat-workspace-message.component.html',
  styleUrl: './chat-workspace-message.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChatWorkspaceMessageComponent {
  message = input.required<Messages>();

  @HostBinding('class.is-mine')
  get isMine() {
    return this.message().isMine;
  }
}
