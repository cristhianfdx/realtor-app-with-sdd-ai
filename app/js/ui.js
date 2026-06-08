/* global RealtorStorage */

var RealtorUI = (function () {
  'use strict';

  // --- SVG Icons ---

  var ICONS = {
    dashboard: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    file: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    bed: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>',
    bath: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1z"/><path d="M6 12V5a2 2 0 0 1 2-2h3v2.25"/><path d="M4 21l1-1.5"/><path d="M20 21l-1-1.5"/></svg>',
    dollar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    mapPin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    calendar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    edit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    image: '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    arrowLeft: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    idCard: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 10h4"/><circle cx="8" cy="14" r="2"/><path d="M14 14h2"/></svg>'
  };

  // --- Badge ---

  function renderBadge(status, type) {
    var cls = 'badge';
    if (type === 'property') {
      if (status === RealtorStorage.PROPERTY_STATUS.AVAILABLE) cls += ' badge--success';
      else if (status === RealtorStorage.PROPERTY_STATUS.RENTED) cls += ' badge--warning';
      else if (status === RealtorStorage.PROPERTY_STATUS.MAINTENANCE) cls += ' badge--info';
    } else if (type === 'contract') {
      if (status === RealtorStorage.CONTRACT_STATUS.ACTIVE) cls += ' badge--success';
      else if (status === RealtorStorage.CONTRACT_STATUS.PENDIENTE) cls += ' badge--warning';
      else if (status === RealtorStorage.CONTRACT_STATUS.FINALIZADO) cls += ' badge--neutral';
    }
    return '<span class="' + cls + '">' + status + '</span>';
  }

  // --- Alert ---

  function renderAlert(message, type) {
    type = type || 'info';
    var icon = type === 'error' ? ICONS.alert : ICONS.info;
    return '<div class="alert alert--' + type + '">' +
      '<span class="alert__icon">' + icon + '</span>' +
      '<span class="alert__text">' + message + '</span>' +
      '</div>';
  }

  // --- Flash message ---

  function renderFlash() {
    var msg = RealtorStorage.getFlash();
    if (!msg) return '';
    return '<div class="flash" id="flash-msg">' +
      '<span>' + msg + '</span>' +
      '<button class="flash__close" onclick="this.parentElement.remove()">&times;</button>' +
      '</div>';
  }

  // --- Metric card ---

  function renderMetricCard(icon, label, value, accent) {
    accent = accent || '';
    return '<div class="metric-card ' + accent + '">' +
      '<div class="metric-card__icon">' + icon + '</div>' +
      '<div class="metric-card__value">' + value + '</div>' +
      '<div class="metric-card__label">' + label + '</div>' +
      '</div>';
  }

  // --- Property card ---

  function renderPropertyCard(prop) {
    var badge = renderBadge(prop.status, 'property');
    return '<div class="card property-card">' +
      '<div class="property-card__image">' +
      '<img src="' + prop.image + '" alt="' + prop.title + '" onerror="this.parentElement.classList.add(\'is-fallback\')" />' +
      '<div class="property-card__image-fallback">' + ICONS.image + '</div>' +
      '</div>' +
      '<div class="property-card__body">' +
      '<div class="property-card__header">' +
      '<h3 class="property-card__title">' + prop.title + '</h3>' +
      badge +
      '</div>' +
      '<p class="property-card__address">' + ICONS.mapPin + ' ' + prop.address + '</p>' +
      '<p class="property-card__desc">' + (prop.description || 'Sin descripción') + '</p>' +
      '<div class="property-card__meta">' +
      '<span>' + ICONS.bed + ' ' + prop.bedrooms + ' rec.</span>' +
      '<span>' + ICONS.bath + ' ' + prop.bathrooms + ' baños</span>' +
      '</div>' +
      '<div class="property-card__footer">' +
      '<span class="property-card__price">$' + Number(prop.price).toLocaleString('es-MX') + ' MXN/mes</span>' +
      '<div class="property-card__actions">' +
      '<a href="edit-property.html?id=' + prop.id + '" class="btn btn--icon" title="Editar">' + ICONS.edit + '</a>' +
      '<button class="btn btn--icon btn--danger" onclick="RealtorApp.deleteProperty(\'' + prop.id + '\')" title="Eliminar">' + ICONS.trash + '</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  // --- Tenant card ---

  function renderTenantCard(tenant) {
    var initials = tenant.name.split(' ').map(function (w) { return w[0]; }).join('').substring(0, 2).toUpperCase();
    return '<div class="card tenant-card">' +
      '<div class="tenant-card__avatar">' + initials + '</div>' +
      '<div class="tenant-card__body">' +
      '<h3 class="tenant-card__name">' + tenant.name + '</h3>' +
      '<div class="tenant-card__info">' +
      '<span>' + ICONS.mail + ' ' + tenant.email + '</span>' +
      '<span>' + ICONS.phone + ' ' + tenant.phone + '</span>' +
      '<span>' + ICONS.idCard + ' ' + tenant.documentId + '</span>' +
      '</div>' +
      '<div class="tenant-card__footer">' +
      '<a href="edit-tenant.html?id=' + tenant.id + '" class="btn btn--icon" title="Editar">' + ICONS.edit + '</a>' +
      '<button class="btn btn--icon btn--danger" onclick="RealtorApp.deleteTenant(\'' + tenant.id + '\')" title="Eliminar">' + ICONS.trash + '</button>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  // --- Rental card ---

  function renderRentalCard(rental) {
    var property = RealtorStorage.getPropertyById(rental.propertyId);
    var tenant = RealtorStorage.getTenantById(rental.tenantId);
    var badge = renderBadge(rental.contractStatus, 'contract');
    return '<div class="card rental-card">' +
      '<div class="rental-card__body">' +
      '<div class="rental-card__header">' +
      '<h3 class="rental-card__property">' + (property ? property.title : 'Propiedad #' + rental.propertyId) + '</h3>' +
      badge +
      '</div>' +
      '<p class="rental-card__tenant">' + ICONS.users + ' ' + (tenant ? tenant.name : 'Inquilino #' + rental.tenantId) + '</p>' +
      '<div class="rental-card__meta">' +
      '<span>' + ICONS.calendar + ' ' + rental.startDate + ' → ' + rental.endDate + '</span>' +
      '<span>' + ICONS.dollar + ' $' + Number(rental.rentAmount).toLocaleString('es-MX') + ' MXN/mes</span>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  // --- Sidebar shell ---

  function mountShell(activeKey) {
    var appEl = document.getElementById('app');
    if (!appEl) return;

    var isInPages = window.location.pathname.indexOf('/pages/') !== -1;
    var dashboardHref = isInPages ? '../index.html' : 'index.html';
    var pagePrefix = isInPages ? '' : 'pages/';

    var navItems = [
      { key: 'dashboard', label: 'Dashboard', icon: ICONS.dashboard, href: dashboardHref },
      { key: 'properties', label: 'Mis propiedades', icon: ICONS.home, href: pagePrefix + 'properties.html' },
      { key: 'tenants', label: 'Inquilinos', icon: ICONS.users, href: pagePrefix + 'tenants.html' },
      { key: 'add-property', label: 'Nueva propiedad', icon: ICONS.plus, href: pagePrefix + 'add-property.html' },
      { key: 'rent-property', label: 'Registrar renta', icon: ICONS.file, href: pagePrefix + 'rent-property.html' }
    ];

    var navHtml = '';
    for (var i = 0; i < navItems.length; i++) {
      var item = navItems[i];
      var isActive = item.key === activeKey ? ' nav__link--active' : '';
      navHtml += '<a href="' + item.href + '" class="nav__link' + isActive + '">' +
        '<span class="nav__icon">' + item.icon + '</span>' +
        '<span class="nav__label">' + item.label + '</span>' +
        '</a>';
    }

    appEl.innerHTML =
      '<aside class="sidebar">' +
      '<div class="sidebar__brand">' +
      '<h1 class="sidebar__title">Realtor</h1>' +
      '<p class="sidebar__subtitle">Gestión de propiedades</p>' +
      '</div>' +
      '<nav class="nav">' + navHtml + '</nav>' +
      '<div class="sidebar__footer">' +
      '<span class="sidebar__version">v1.0.0</span>' +
      '</div>' +
      '</aside>' +
      '<main class="main" id="main-content"></main>';
  }

  // --- Form field ---

  function renderFormField(label, name, type, value, required, placeholder) {
    type = type || 'text';
    value = value || '';
    required = required || false;
    placeholder = placeholder || '';
    var reqAttr = required ? ' required' : '';
    var reqMark = required ? ' <span class="form__required">*</span>' : '';

    if (type === 'textarea') {
      return '<div class="form__group">' +
        '<label class="form__label" for="' + name + '">' + label + reqMark + '</label>' +
        '<textarea class="form__input form__textarea" id="' + name + '" name="' + name + '" placeholder="' + placeholder + '"' + reqAttr + '>' + value + '</textarea>' +
        '</div>';
    }

    if (type === 'select') {
      return '<div class="form__group">' +
        '<label class="form__label" for="' + name + '">' + label + reqMark + '</label>' +
        '<select class="form__input form__select" id="' + name + '" name="' + name + '"' + reqAttr + '>' +
        value +
        '</select>' +
        '</div>';
    }

    return '<div class="form__group">' +
      '<label class="form__label" for="' + name + '">' + label + reqMark + '</label>' +
      '<input class="form__input" type="' + type + '" id="' + name + '" name="' + name + '" value="' + value + '" placeholder="' + placeholder + '"' + reqAttr + ' />' +
      '</div>';
  }

  // --- Confirm dialog ---

  function confirmAction(message, onConfirm) {
    if (window.confirm(message)) {
      onConfirm();
    }
  }

  // --- Page header ---

  function renderPageHeader(title, subtitle, backHref) {
    var backBtn = '';
    if (backHref) {
      backBtn = '<a href="' + backHref + '" class="btn btn--ghost page-header__back">' + ICONS.arrowLeft + ' Volver</a>';
    }
    return '<div class="page-header">' +
      backBtn +
      '<div>' +
      '<h2 class="page-header__title">' + title + '</h2>' +
      (subtitle ? '<p class="page-header__subtitle">' + subtitle + '</p>' : '') +
      '</div>' +
      '</div>';
  }

  // --- Empty state ---

  function renderEmptyState(icon, message) {
    return '<div class="empty-state">' +
      '<div class="empty-state__icon">' + (icon || ICONS.home) + '</div>' +
      '<p class="empty-state__message">' + message + '</p>' +
      '</div>';
  }

  // --- Public API ---

  return {
    ICONS: ICONS,
    renderBadge: renderBadge,
    renderAlert: renderAlert,
    renderFlash: renderFlash,
    renderMetricCard: renderMetricCard,
    renderPropertyCard: renderPropertyCard,
    renderTenantCard: renderTenantCard,
    renderRentalCard: renderRentalCard,
    mountShell: mountShell,
    renderFormField: renderFormField,
    confirmAction: confirmAction,
    renderPageHeader: renderPageHeader,
    renderEmptyState: renderEmptyState
  };
})();
