import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { itemIconUrl, plantIconUrl } from '../icons';

/** Vispārīgs sprite, ja konkrētas ikonas nav, emocijzīmes UI nerādām */
const FALLBACK = '/icons/plants/parsley.png';

/** Rāda PNG ikonu, ja tāda ir, citādi vispārīgu sprite, un tukšs alt nozīmē, ka ikona ir tikai rotājums */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (url(); as s) {
      <img [src]="s" [attr.alt]="alt()" [width]="size()" [height]="size()" loading="lazy" decoding="async" />
    }
  `,
  styles: `
    :host { display: inline-flex; align-items: center; justify-content: center; vertical-align: middle; line-height: 1; flex: none; }
    img { display: block; object-fit: contain; }
  `,
})
export class AppIcon {
  readonly src = input<string | null | undefined>(null);
  readonly plant = input<string | null | undefined>(null);
  readonly item = input<string | null | undefined>(null);
  readonly emoji = input<string | null | undefined>(null);
  readonly size = input(20);
  readonly alt = input('');
  protected readonly url = computed(() => this.src() || plantIconUrl(this.plant()) || itemIconUrl(this.item()) || (this.emoji() ? FALLBACK : null));
}
