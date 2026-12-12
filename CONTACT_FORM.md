# Formularz kontaktowy

## Proponowane rozwiązanie

Formularz w Astro z polską i angielską wersją pól oraz komunikatów. Na początek wystarczą trzy pola: imię, e-mail i wiadomość. Jeden endpoint na Vercelu przyjmie zgłoszenie, zweryfikuje dane i wyśle zwykły e-mail tekstowy przez Resend. Pozostałe podstrony mogą nadal być statyczne.

Nadawcą będzie adres w domenie zweryfikowanej w Resend. Adres osoby wypełniającej formularz trafi do `Reply-To`, dzięki czemu można jej odpisać bezpośrednio ze skrzynki. Klucz Resend pozostanie po stronie serwera. Jeśli potrzebna będzie ochrona przed spamem, można dodać Cloudflare Turnstile z weryfikacją tokena w endpoincie.

## Kiedy przyda się React Email

React Email służy do projektowania szablonów wiadomości. Warto po niego sięgnąć, jeśli później będziemy chcieli wysyłać sformatowane potwierdzenia po polsku i angielsku. Do przekazania wiadomości na skrzynkę wystarczy tekst.

## Prostsza opcja

Formspree przyjmie zgłoszenia z formularza bez własnego endpointu. To szybszy start, jeśli ważniejsza jest prostota konfiguracji. Trzeba uwzględnić limit zgłoszeń w wybranym planie i to, że zgłoszenia będą także dostępne w panelu usługi.

## Dokumentacja

- [Astro — obsługa żądań po stronie serwera](https://docs.astro.build/en/guides/on-demand-rendering/)
- [Resend — wysyłka wiadomości](https://resend.com/docs/api-reference/emails/send-email) i [weryfikacja domeny nadawcy](https://resend.com/docs/dashboard/domains/introduction)
- [React Email](https://github.com/resend/react-email)
- [Formspree — plany](https://formspree.io/plans/)
- [Cloudflare Turnstile — weryfikacja po stronie serwera](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
