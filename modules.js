// Product tour content. English first; Spanish adapted from it.
// Each step image lives in shots/<module id>-<step number>.png (English) and
// shots/<module id>-<step number>.es.png (Spanish, optional).
// status: "ready" = verified in the test environment · "test" = works in test mode only.
window.TOUR = {
  title: { en: "What you can do with Suma", es: "Lo que puedes hacer con Suma" },
  lead: {
    en: "Bookkeeping for small businesses, in English and Spanish. A step-by-step look at each part of the app.",
    es: "Contabilidad para pequeños negocios, en inglés y español. Un recorrido paso a paso por cada parte de la app.",
  },
  note: {
    en: "Preview. Screens come from the test environment with sample data only.",
    es: "Vista previa. Las pantallas vienen del entorno de pruebas, solo con datos de ejemplo.",
  },
  modules: [
    {
      id: "start", status: "ready",
      name: { en: "Get started", es: "Primeros pasos" },
      what: { en: "Create your account, set up your business, and bring in what you already have.", es: "Crea tu cuenta, configura tu negocio y trae lo que ya tienes." },
      steps: [
        { en: "Create your account and confirm it with a code.", es: "Crea tu cuenta y confírmala con un código." },
        { en: "Name your business and tell us what kind of business it is.", es: "Ponle nombre a tu negocio y dinos a qué se dedica." },
        { en: "Follow the setup checklist: opening balances, customers, vendors, and products and services.", es: "Sigue la lista de configuración: saldos iniciales, clientes, proveedores, y productos y servicios." },
        { en: "Moving from QuickBooks or Excel? Import your files and review them before anything is posted.", es: "¿Vienes de QuickBooks o Excel? Importa tus archivos y revísalos antes de registrar nada." },
      ],
    },
    {
      id: "home", status: "ready",
      name: { en: "Home", es: "Inicio" },
      what: { en: "Three numbers that tell you where you stand, each with a plain explanation.", es: "Tres cifras que te dicen cómo vas, cada una con una explicación sencilla." },
      steps: [
        { en: "See Money in your books, What you earned, and Still owed to you.", es: "Mira Dinero en tus libros, Lo que ganaste y Lo que te deben." },
        { en: "Tap any of the three numbers to see how we got it.", es: "Toca cualquiera de las tres cifras para ver cómo se calcula." },
        { en: "Ask a question about your books in plain words.", es: "Haz una pregunta sobre tus libros con tus propias palabras." },
      ],
    },
    {
      id: "receipts", status: "ready",
      name: { en: "Receipts", es: "Recibos" },
      what: { en: "Snap a photo and keep every expense with its proof.", es: "Toma una foto y guarda cada gasto con su comprobante." },
      steps: [
        { en: "Take a photo of a receipt, even without a connection.", es: "Toma una foto del recibo, incluso sin conexión." },
        { en: "Review the vendor, date, amount, and category.", es: "Revisa el proveedor, la fecha, el monto y la categoría." },
        { en: "Confirm to record the expense with the image attached.", es: "Confirma para registrar el gasto con la imagen adjunta." },
      ],
    },
    {
      id: "sales", status: "ready",
      name: { en: "Invoices and getting paid", es: "Facturas y cobros" },
      what: { en: "Send invoices, follow up, and know who still owes you.", es: "Envía facturas, dales seguimiento y mira quién te debe." },
      steps: [
        { en: "Create an invoice with line items and sales tax.", es: "Crea una factura con líneas e impuesto a las ventas." },
        { en: "Send it. Your customer gets a private link and a PDF.", es: "Envíala. Tu cliente recibe un enlace privado y un PDF." },
        { en: "See when it was viewed, and record the payment when it arrives.", es: "Mira cuándo la vieron y registra el cobro cuando llegue." },
        { en: "Set an invoice to repeat weekly, monthly, quarterly, or yearly.", es: "Haz que una factura se repita cada semana, mes, trimestre o año." },
        { en: "Turn on payment reminders before and after the due date.", es: "Activa recordatorios de pago antes y después del vencimiento." },
        { en: "Open a customer statement and download it as a PDF.", es: "Abre el estado de cuenta de un cliente y descárgalo en PDF." },
        { en: "Issue a credit memo for a return or a correction.", es: "Emite una nota de crédito por una devolución o corrección." },
      ],
    },
    {
      id: "bills", status: "ready",
      name: { en: "Bills and expenses", es: "Cuentas por pagar y gastos" },
      what: { en: "Track what you owe and what you spent.", es: "Controla lo que debes y lo que gastaste." },
      steps: [
        { en: "Record a purchase from a vendor: paid now as an expense, or due later as a bill.", es: "Registra una compra a un proveedor: como gasto pagado ahora o como cuenta por pagar." },
        { en: "Record the payment and choose which account it came from.", es: "Registra el pago y elige de qué cuenta salió." },
        { en: "Set rent and other regular bills to repeat.", es: "Programa la renta y otras cuentas por pagar fijas para que se repitan." },
        { en: "Void or correct an entry, with a reason kept in the history.", es: "Anula o corrige un registro; el motivo queda en el historial." },
      ],
    },
    {
      id: "banking", status: "ready",
      name: { en: "Bank", es: "Banco" },
      what: { en: "Match your books to your bank and credit card statements.", es: "Empata tus libros con tus estados de cuenta de banco y tarjeta." },
      steps: [
        { en: "Add your bank accounts and credit cards.", es: "Agrega tus cuentas de banco y tarjetas de crédito." },
        { en: "Import a statement file (CSV, OFX, QBO, or PDF).", es: "Importa un estado de cuenta (CSV, OFX, QBO o PDF)." },
        { en: "Create a rule: when the description contains a word, suggest a category.", es: "Crea una regla: si la descripción contiene una palabra, sugiere una categoría." },
        { en: "Review suggestions. Nothing is recorded until you confirm.", es: "Revisa las sugerencias. Nada se registra hasta que confirmes." },
        { en: "Reconcile: see what matches, what is missing, and the difference.", es: "Concilia: mira qué coincide, qué falta y la diferencia." },
        { en: "Record a transfer between your accounts or a credit card payment.", es: "Registra una transferencia entre tus cuentas o el pago de la tarjeta." },
      ],
    },
    {
      id: "tax", status: "ready",
      name: { en: "Sales tax", es: "Impuesto a las ventas" },
      what: { en: "Keep the tax you collect separate from what you earned.", es: "Mantén el impuesto que cobras separado de lo que ganaste." },
      steps: [
        { en: "Add the sales tax rates you charge.", es: "Agrega las tasas de impuesto que cobras." },
        { en: "Mark a customer or an item as tax-exempt, with a reason.", es: "Marca un cliente o artículo como exento, con su motivo." },
        { en: "See the sales tax report: tax charged, collected, paid to the state, and still owed.", es: "Mira el informe: impuesto facturado, cobrado, pagado al estado y por pagar." },
        { en: "Record a payment you already made to the state.", es: "Registra un pago que ya hiciste al estado." },
      ],
      fine: { en: "Suma records and totals sales tax. It does not file returns or give tax advice.", es: "Suma registra y totaliza el impuesto. No presenta declaraciones ni da asesoría fiscal." },
    },
    {
      id: "team", status: "ready",
      name: { en: "Your team and approvals", es: "Tu equipo y aprobaciones" },
      what: { en: "Let others help without giving up control.", es: "Deja que otros ayuden sin perder el control." },
      steps: [
        { en: "Invite an employee or your accountant.", es: "Invita a un empleado o a tu contador." },
        { en: "An employee enters a sale or a receipt. It waits for you.", es: "Un empleado registra una venta o un recibo. Queda esperando tu revisión." },
        { en: "Approve, correct, or reject from Home.", es: "Aprueba, corrige o rechaza desde Inicio." },
        { en: "Trust someone? Let that person post without approval.", es: "¿Confías en alguien? Permite que esa persona registre sin aprobación." },
      ],
    },
    {
      id: "accountant", status: "ready",
      name: { en: "For your accountant", es: "Para tu contador" },
      what: { en: "The full set of accounting tools, kept out of your way until you need them.", es: "Las herramientas contables completas, fuera de tu camino hasta que las necesites." },
      steps: [
        { en: "Run reports: Profit & Loss, Balance Sheet, Statement of Cash Flows, Trial Balance, General Ledger, A/R Aging, and A/P Aging.", es: "Genera informes: estado de resultados, balance general, estado de flujos de efectivo, balanza de comprobación, libro mayor y antigüedad de saldos por cobrar y por pagar." },
        { en: "Post a journal entry. It must balance before it can be saved.", es: "Registra un asiento contable. Debe cuadrar antes de guardarse." },
        { en: "Close a period so reviewed dates cannot change.", es: "Cierra un período para que las fechas revisadas no cambien." },
        { en: "Check the change history: who did what, and when.", es: "Consulta el historial de cambios: quién hizo qué y cuándo." },
        { en: "Total payments to 1099 contractors for the year.", es: "Suma los pagos del año a contratistas 1099." },
        { en: "Register fixed assets and record depreciation.", es: "Registra activos fijos y su depreciación." },
        { en: "Track inventory: purchases, sales with cost of goods sold, and adjustments.", es: "Controla inventario: compras, ventas con su costo y ajustes." },
        { en: "Set a budget and compare it with actual results.", es: "Define un presupuesto y compáralo con lo real." },
      ],
    },
    {
      id: "data", status: "ready",
      name: { en: "Your data and help", es: "Tus datos y ayuda" },
      what: { en: "Your books are yours. Take them with you any time.", es: "Tus libros son tuyos. Llévatelos cuando quieras." },
      steps: [
        { en: "Download everything as a ZIP file for you or your accountant.", es: "Descarga todo en un archivo ZIP para ti o tu contador." },
        { en: "Open the Help Center for step-by-step guides in English and Spanish.", es: "Abre el Centro de ayuda con guías paso a paso en inglés y español." },
      ],
    },
  ],
  notYet: {
    title: { en: "Not live yet", es: "Todavía no disponible" },
    items: [
      { en: "Online card payments: the customer payment page runs in test mode only.", es: "Pagos en línea con tarjeta: la página de pago del cliente funciona solo en modo de prueba." },
      { en: "Automatic bank connections: statements are imported from files for now.", es: "Conexión automática con bancos: por ahora los estados de cuenta se importan desde archivos." },
      { en: "Email delivery: messages go to a test outbox, not to real inboxes.", es: "Envío de correo: los mensajes van a una bandeja de prueba, no a buzones reales." },
      { en: "Payroll: not included.", es: "Nómina: no incluida." },
    ],
  },
};
