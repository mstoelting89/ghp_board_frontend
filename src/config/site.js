/**
 * Zentrale Angaben der Webseite – hier ändern statt in den einzelnen Komponenten.
 */
export const contactEmail = 'vorstand@guitarheartsproject.de';

export const address = {
    name: 'The Guitar Hearts Project e.V.',
    street: 'Langgasse 17',
    city: '56348 Bornich',
    country: 'Germany',
};

export const bankAccount = {
    holder: 'The Guitar Hearts Project e.V',
    iban: 'DE81510500150688153089',
    bank: 'Nassauische Sparkasse',
    receiptEmail: 'guitarheartsproject@outlook.de',
};

export const socialLinks = [
    { name: 'WhatsApp', icon: ['fab', 'whatsapp'], url: 'https://wa.me/491626068086', color: '#25D366' },
    { name: 'Facebook', icon: ['fab', 'facebook-f'], url: 'https://www.facebook.com/guitarheartsprojecteV', color: '#3B5998' },
    { name: 'Instagram', icon: ['fab', 'instagram'], url: 'https://www.instagram.com/guitarheartsproject/', color: '#C13584' },
];

/** IBAN in Vierergruppen: DE81 5105 0015 … */
export const formatIban = (iban) => iban.replace(/(.{4})/g, '$1 ').trim();
