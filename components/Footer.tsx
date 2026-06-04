export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Svendborg Sund Bådudlejning</h3>
            <p className="text-gray-400 text-sm mb-4">
              Din lokale bådudlejning siden 2005. Professionel, sikker, og familievenlig.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-2xl hover:text-blue-400 transition-colors">📘</a>
              <a href="#" className="text-2xl hover:text-pink-400 transition-colors">📷</a>
              <a href="#" className="text-2xl hover:text-green-400 transition-colors">💬</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Hurtige Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Book Nu</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vores Flåde</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Priser</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vejr Garanti</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kontakt</a></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-bold mb-4">Information</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Betingelser</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privatlivspolitik</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sikkerhedsregler</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Forsikring</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Kontakt</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div>
                <div className="font-semibold text-white mb-1">Adresse:</div>
                Vindebyøre 7<br />
                5700 Svendborg<br />
                Danmark
              </div>
              <div>
                <div className="font-semibold text-white mb-1">Telefon:</div>
                <a href="tel:+4562225511" className="hover:text-white transition-colors">
                  +45 62 22 55 11
                </a>
              </div>
              <div>
                <div className="font-semibold text-white mb-1">Email:</div>
                <a href="mailto:info@svendborgbaad.dk" className="hover:text-white transition-colors">
                  info@svendborgbaad.dk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>© 2026 Svendborg Sund Bådudlejning. Alle rettigheder forbeholdes.</p>
          <p className="mt-2">
            Godkendt af <span className="text-blue-400">Søfartsstyrelsen</span> |
            Medlem af <span className="text-blue-400">Dansk Sejlunion</span>
          </p>
        </div>
      </div>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-orange-500 p-4 shadow-2xl md:hidden z-50">
        <button className="w-full bg-white text-orange-600 py-4 rounded-lg font-bold text-lg shadow-lg">
          📞 Ring Nu: +45 62 22 55 11
        </button>
      </div>
    </footer>
  )
}
