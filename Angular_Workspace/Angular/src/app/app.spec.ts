import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { BookingService } from './services/booking.service';
import { ConferenceService } from './services/conference.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the header title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Conference App');
  });

  it('should show the booking count in the navbar after a booking', async () => {
    const fixture = TestBed.createComponent(App);
    const booking = TestBed.inject(BookingService);
    const conferences = TestBed.inject(ConferenceService);
    const before = conferences.getById(1)!.nbParticipants;

    expect(booking.book(1)).toBe(true);
    expect(booking.book(1)).toBe(false); // déjà réservée
    expect(booking.book(3)).toBe(false); // complète

    await fixture.whenStable();
    fixture.detectChanges();
    const badge = (fixture.nativeElement as HTMLElement).querySelector('.badge');
    expect(badge?.textContent?.trim()).toBe('1');
    expect(conferences.getById(1)!.nbParticipants).toBe(before + 1);

    booking.cancel(1);
    expect(booking.bookingCount()).toBe(0);
    expect(conferences.getById(1)!.nbParticipants).toBe(before);
  });
});
