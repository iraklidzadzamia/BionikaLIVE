#!/bin/bash

# Script to replace WhatsApp with Messenger across all HTML files

cd "/Users/iraklidzadzamia/Desktop/new bionika site for google"

# Process each HTML file (except vaccination.html and passport.html which are already done)
for file in consultation.html emergency.html dentistry.html surgery.html index.html; do
    echo "Processing $file..."

    # Create backup
    cp "$file" "$file.bak"

    # Replace WhatsApp tracking with Messenger tracking
    sed -i '' "s/wa\.me/m.me\/bionikaclinic/g" "$file"
    sed -i '' "s/whatsapp_click/messenger_click/g" "$file"
    sed -i '' "s/'WhatsApp Button'/'Messenger Button'/g" "$file"
    sed -i '' 's/"WhatsApp Button"/"Messenger Button"/g' "$file"

    # Replace class names
    sed -i '' "s/whatsapp-header-btn/header-messenger-btn/g" "$file"
    sed -i '' "s/whatsapp-float/floating-messenger/g" "$file"
    sed -i '' "s/btn-whatsapp/btn-messenger/g" "$file"

    # Replace button text
    sed -i '' "s/Book via WhatsApp/💙 Message on Facebook/g" "$file"
    sed -i '' "s/WhatsApp Booking/💙 Message on Facebook/g" "$file"
    sed -i '' "s/Book Now/💙 Message/g" "$file"

    # Replace aria labels
    sed -i '' 's/aria-label="Contact via WhatsApp"/aria-label="Message us on Facebook"/g' "$file"
    sed -i '' 's/aria-label="WhatsApp"/aria-label="Message us on Facebook"/g' "$file"
    sed -i '' 's/aria-label="Contact us on WhatsApp"/aria-label="Message us on Facebook"/g' "$file"

    echo "✓ $file updated"
done

echo ""
echo "All files processed. Backups saved with .bak extension"
