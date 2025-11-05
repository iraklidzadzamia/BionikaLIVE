#!/usr/bin/env python3
"""
Script to add missing structural components to all HTML service pages
"""

import re

# File configurations with page-specific details
pages = {
    'emergency.html': {
        'title': 'Emergency Care',
        'price': '₾100+',
        'details': '24/7 Emergency support available<br>Immediate medical attention for your pet'
    },
    'dentistry.html': {
        'title': 'Dentistry Services',
        'price': '₾250',
        'details': 'Professional teeth cleaning & scaling<br>Complete dental care for your pet'
    },
    'surgery.html': {
        'title': 'Surgery Services',
        'price': '₾180',
        'details': 'Safe surgical procedures<br>Spaying, neutering & more'
    }
}

opening_hours_banner = '''    <!-- Opening Hours Banner -->
    <div class="opening-hours-banner">
        ⏰ <strong>Daily: 11:00 - 20:00</strong> | 📍 63 Beri Gabriel Salosi St
    </div>

'''

def create_price_card(title, price, details):
    return f'''        <!-- Price Card (Mobile Prominent) -->
        <div class="mobile-price-card">
            <h3>{title}</h3>
            <div class="price-amount">{price}</div>
            <p class="price-details">
                {details}
            </p>
            <a href="tel:+995511252470" class="btn-call">📞 Call: 511 25 24 70</a>
            <a href="https://m.me/bionikaclinic" class="btn-messenger" target="_blank" rel="noopener">💙 Message on Facebook</a>
        </div>

'''

contact_footer = '''
        <!-- Contact Footer Section -->
        <section class="contact-footer">
            <h2>Contact Bionika</h2>
            <a href="tel:+995511252470" class="btn-call">📞 Call: 511 252 470</a>
            <a href="https://m.me/bionikaclinic" class="btn-messenger" target="_blank" rel="noopener">💙 Message on Facebook</a>

            <div class="contact-details">
                <p class="phone-large">📞 <a href="tel:+995511252470">+995 511 252 470</a></p>
                <p>⏰ <strong>Daily: 11:00 - 20:00</strong></p>
                <p>📍 63 Beri Gabriel Salosi Avenue, Tbilisi 0162</p>
                <a href="https://maps.google.com/?q=63+Beri+Gabriel+Salosi+Avenue+Tbilisi" target="_blank" rel="noopener" class="btn-messenger" style="margin-top: 16px;">
                    🗺️ Get Directions
                </a>
            </div>
        </section>
'''

messenger_header_btn = '''                <a href="https://m.me/bionikaclinic" class="header-messenger-btn" target="_blank" rel="noopener" aria-label="Message us on Facebook">
                    <img src="images/messenger.svg" alt="Messenger" width="24" height="24" style="filter: brightness(0) invert(1);">
                </a>'''

floating_messenger = '''    <!-- Floating Messenger Button -->
    <a href="https://m.me/bionikaclinic"
       class="floating-messenger"
       target="_blank"
       rel="noopener"
       aria-label="Message us on Facebook">
        💙
    </a>'''

for filename, config in pages.items():
    print(f"Processing {filename}...")

    try:
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()

        # 1. Add opening hours banner after </header>
        if 'opening-hours-banner' not in content:
            content = content.replace('    </header>\n\n', f'    </header>\n\n{opening_hours_banner}')

        # 2. Replace header Messenger button SVG with image
        content = re.sub(
            r'<a href="[^"]*" class="header-messenger-btn"[^>]*>.*?</a>',
            messenger_header_btn,
            content,
            flags=re.DOTALL
        )

        # 3. Add price card after first page-hero section
        if 'mobile-price-card' not in content:
            price_card = create_price_card(config['title'], config['price'], config['details'])
            content = re.sub(
                r'(</section>\s*\n\s*<!-- Page Content -->)',
                f'{price_card}\\1',
                content,
                count=1
            )

        # 4. Add contact footer before </main>
        if 'contact-footer' not in content:
            content = content.replace('    </main>\n', f'{contact_footer}    </main>\n')

        # 5. Replace floating button
        content = re.sub(
            r'<!-- Floating.*?Button -->\s*<a[^>]*class="floating-messenger"[^>]*>.*?</a>',
            floating_messenger,
            content,
            flags=re.DOTALL
        )

        # Write back
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(content)

        print(f"✓ {filename} updated successfully")

    except Exception as e:
        print(f"✗ Error processing {filename}: {e}")

print("\nAll service pages updated!")
