@Component({
  selector: 'app-live-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p>Last price: {{ latestPrice }}</p>
    <app-price-card [price]="priceData" />   <!-- OnPush child -->
    <div *ngFor="let p of prices$ | async">{{ p }}</div>
  `
})
export class LiveChartComponent implements OnInit {
  latestPrice = 0;
  priceData = { value: 0, currency: 'GBP' };
  prices$ = this.priceService.stream$; // async pipe handles this ✅

  constructor(
    private priceService: PriceService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // Third-party charting lib callback — outside Angular zone
    externalChartLib.onTick(price => {
      this.latestPrice = price;

      // ✅ New object reference — triggers OnPush child
      this.priceData = { ...this.priceData, value: price };

      // ✅ markForCheck — tells Angular to check this component next cycle
      this.cdr.markForCheck();
    });
  }
}