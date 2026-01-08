import { Directive, ElementRef, Renderer2, OnInit, Input, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
    selector: '[appScrollAnimation]',
    standalone: true
})
export class ScrollAnimationDirective implements OnInit {
    @Input() animationType: 'fade-in' | 'slide-left' | 'slide-right' | 'zoom-in' = 'fade-in';
    @Input() delay: string = '0ms';

    constructor(
        private el: ElementRef,
        private renderer: Renderer2,
        @Inject(PLATFORM_ID) private platformId: Object
    ) { }

    ngOnInit() {
        if (isPlatformBrowser(this.platformId)) {
            // Initial style to hide element
            this.renderer.addClass(this.el.nativeElement, 'hidden-element');
            this.renderer.addClass(this.el.nativeElement, `anim-${this.animationType}`);
            this.renderer.setStyle(this.el.nativeElement, 'transition-delay', this.delay);

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.renderer.addClass(this.el.nativeElement, 'visible-element');
                        observer.unobserve(this.el.nativeElement); // Animate once
                    }
                });
            }, {
                threshold: 0.15, // Trigger when 15% visible
                rootMargin: '0px 0px -50px 0px'
            });

            observer.observe(this.el.nativeElement);
        }
    }
}
