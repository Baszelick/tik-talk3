import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  Renderer2,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import {GlobalStoreService} from '@tt/data-access';
import {PostService} from '@tt/data-access';
import {Debounce} from '../../decorators/debounce.decorator';
import {PostInputComponent} from '../../ui';
import { PostComponent } from '../post/post.component';
import {Store} from '@ngrx/store';
import {postActions} from '@tt/data-access';
import {selectAllPosts} from '@tt/data-access';



@Component({
  selector: 'app-post-feed',
  imports: [PostInputComponent, PostComponent],
  templateUrl: './post-feed.component.html',
  styleUrl: './post-feed.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostFeedComponent {
  store = inject(Store);
  profile = inject(GlobalStoreService).me;
  postService = inject(PostService);
  hostElement = inject(ElementRef);
  r2 = inject(Renderer2);
  feed = this.store.selectSignal(selectAllPosts);

  @HostListener('window:resize')
  @Debounce(300)
  onWindowResize() {
    this.resizeFeed();
  }


  ngOnInit() {
    this.store.dispatch(postActions.featurePosts({}));
  }

  ngAfterViewInit() {
    this.resizeFeed();
  }

  resizeFeed() {
    const { top } = this.hostElement.nativeElement.getBoundingClientRect();
    const height = window.innerHeight - top - 24 - 24;
    this.r2.setStyle(this.hostElement.nativeElement, 'height', `${height}px`);
  }

  onCreatePost(postText: string) {
    if (!postText) return;

    firstValueFrom(
      this.postService.createPost({
        title: 'Клевый пост',
        content: postText,
        authorId: this.profile()!.id,
      })
    ).then(() => {
      postText = '';
      this.store.dispatch(postActions.featurePosts({}));
    });
  }
}
