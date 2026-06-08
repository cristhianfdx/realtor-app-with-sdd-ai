/* global RealtorStorage, RealtorUI, RealtorProperties, RealtorTenants, RealtorRentals */

var RealtorApp = (function () {
  'use strict';

  function init() {
    RealtorStorage.init();
  }

  // --- Routing ---

  function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  // --- Dashboard ---

  function renderDashboard() {
    RealtorUI.mountShell('dashboard');
    var main = document.getElementById('main-content');
    if (!main) return;

    var properties = RealtorProperties.getAll();
    var tenants = RealtorTenants.getAll();
    var rentals = RealtorRentals.getAll();
    var statusCounts = RealtorProperties.countByStatus();
    var contractCounts = RealtorRentals.countByStatus();

    var totalIncome = 0;
    for (var i = 0; i < rentals.length; i++) {
      if (rentals[i].contractStatus === RealtorStorage.CONTRACT_STATUS.ACTIVE) {
        totalIncome += Number(rentals[i].rentAmount);
      }
    }

    var html = '';
    html += RealtorUI.renderFlash();

    // Metrics row
    html += '<div class="metrics">';
    html += RealtorUI.renderMetricCard(RealtorUI.ICONS.home, 'Total propiedades', properties.length, 'metric-card--primary');
    html += RealtorUI.renderMetricCard(RealtorUI.ICONS.users, 'Inquilinos', tenants.length, 'metric-card--secondary');
    html += RealtorUI.renderMetricCard(RealtorUI.ICONS.file, 'Contratos activos', contractCounts[RealtorStorage.CONTRACT_STATUS.ACTIVE], 'metric-card--success');
    html += RealtorUI.renderMetricCard(RealtorUI.ICONS.dollar, 'Ingreso mensual', '$' + totalIncome.toLocaleString('es-MX'), 'metric-card--accent');
    html += '</div>';

    // Quick actions
    html += '<div class="quick-actions">';
    html += '<a href="pages/add-property.html" class="quick-action">' + RealtorUI.ICONS.plus + '<span>Nueva propiedad</span></a>';
    html += '<a href="pages/rent-property.html" class="quick-action">' + RealtorUI.ICONS.file + '<span>Registrar renta</span></a>';
    html += '<a href="pages/add-tenant.html" class="quick-action">' + RealtorUI.ICONS.users + '<span>Nuevo inquilino</span></a>';
    html += '</div>';

    // Recent properties
    html += '<div class="section">';
    html += '<div class="section__header">';
    html += '<h3 class="section__title">Propiedades recientes</h3>';
    html += '<a href="pages/properties.html" class="btn btn--ghost">Ver todas</a>';
    html += '</div>';
    html += '<div class="card-grid">';
    if (properties.length === 0) {
      html += RealtorUI.renderEmptyState(RealtorUI.ICONS.home, 'No hay propiedades registradas aún.');
    } else {
      var recentProps = properties.slice(-3).reverse();
      for (var r = 0; r < recentProps.length; r++) {
        html += RealtorUI.renderPropertyCard(recentProps[r]);
      }
    }
    html += '</div></div>';

    // Recent rentals
    html += '<div class="section">';
    html += '<div class="section__header">';
    html += '<h3 class="section__title">Rentas activas</h3>';
    html += '</div>';
    html += '<div class="card-grid">';
    var activeRentals = [];
    for (var j = 0; j < rentals.length; j++) {
      if (rentals[j].contractStatus === RealtorStorage.CONTRACT_STATUS.ACTIVE) {
        activeRentals.push(rentals[j]);
      }
    }
    if (activeRentals.length === 0) {
      html += RealtorUI.renderEmptyState(RealtorUI.ICONS.file, 'No hay rentas activas.');
    } else {
      for (var k = 0; k < activeRentals.length; k++) {
        html += RealtorUI.renderRentalCard(activeRentals[k]);
      }
    }
    html += '</div></div>';

    main.innerHTML = html;
  }

  // --- Properties list ---

  function renderPropertiesList() {
    RealtorUI.mountShell('properties');
    var main = document.getElementById('main-content');
    if (!main) return;

    var statusFilter = getQueryParam('status') || '';
    var properties = RealtorProperties.listByStatus(statusFilter);

    var html = '';
    html += RealtorUI.renderFlash();
    html += RealtorUI.renderPageHeader('Mis propiedades', properties.length + ' propiedades' + (statusFilter ? ' (' + statusFilter + ')' : ' registradas'), null);

    // Status filter
    var allSelected = statusFilter === '' ? ' selected' : '';
    var availSelected = statusFilter === RealtorStorage.PROPERTY_STATUS.AVAILABLE ? ' selected' : '';
    var rentedSelected = statusFilter === RealtorStorage.PROPERTY_STATUS.RENTED ? ' selected' : '';
    var maintSelected = statusFilter === RealtorStorage.PROPERTY_STATUS.MAINTENANCE ? ' selected' : '';
    html += '<div class="filter-bar">' +
      '<a href="add-property.html" class="btn btn--primary">' + RealtorUI.ICONS.plus + ' Nueva propiedad</a>' +
      '<select class="form__input form__select filter-bar__select" id="status-filter" onchange="RealtorApp.filterByStatus(this.value)">' +
      '<option value=""' + allSelected + '>Todos los estados</option>' +
      '<option value="' + RealtorStorage.PROPERTY_STATUS.AVAILABLE + '"' + availSelected + '>Disponible</option>' +
      '<option value="' + RealtorStorage.PROPERTY_STATUS.RENTED + '"' + rentedSelected + '>Rentada</option>' +
      '<option value="' + RealtorStorage.PROPERTY_STATUS.MAINTENANCE + '"' + maintSelected + '>En mantenimiento</option>' +
      '</select>' +
      '</div>';

    html += '<div class="card-grid card-grid--3col">';
    if (properties.length === 0) {
      html += RealtorUI.renderEmptyState(RealtorUI.ICONS.home, 'No hay propiedades que coincidan con el filtro.');
    } else {
      for (var i = 0; i < properties.length; i++) {
        html += RealtorUI.renderPropertyCard(properties[i]);
      }
    }
    html += '</div>';

    main.innerHTML = html;
  }

  function filterByStatus(status) {
    if (status) {
      window.location.href = 'properties.html?status=' + encodeURIComponent(status);
    } else {
      window.location.href = 'properties.html';
    }
  }

  // --- Add property ---

  function renderAddProperty() {
    RealtorUI.mountShell('add-property');
    var main = document.getElementById('main-content');
    if (!main) return;

    var html = '';
    html += RealtorUI.renderFlash();
    html += RealtorUI.renderPageHeader('Nueva propiedad', 'Registra una nueva propiedad en el sistema', '../index.html');

    html += '<form class="form" id="property-form" onsubmit="return RealtorApp.handleAddProperty(event)">';
    html += RealtorUI.renderFormField('Título', 'title', 'text', '', true, 'Ej: Departamento Centro Histórico');
    html += RealtorUI.renderFormField('Dirección', 'address', 'text', '', true, 'Ej: Calle Real 123, Centro, CDMX');
    html += RealtorUI.renderFormField('Precio mensual (MXN)', 'price', 'number', '', true, 'Ej: 8500');
    html += RealtorUI.renderFormField('Recámaras', 'bedrooms', 'number', '0', true, 'Ej: 2');
    html += RealtorUI.renderFormField('Baños', 'bathrooms', 'number', '0', true, 'Ej: 1');
    html += RealtorUI.renderFormField('Descripción', 'description', 'textarea', '', false, 'Describe la propiedad...');
    html += RealtorUI.renderFormField('URL de imagen (opcional)', 'image', 'text', '', false, 'https://ejemplo.com/imagen.jpg');
    html += '<div class="form__group">' +
      '<label class="form__label" for="status">Estado <span class="form__required">*</span></label>' +
      '<select class="form__input form__select" id="status" name="status" required>' +
      '<option value="' + RealtorStorage.PROPERTY_STATUS.AVAILABLE + '">Disponible</option>' +
      '<option value="' + RealtorStorage.PROPERTY_STATUS.RENTED + '">Rentada</option>' +
      '<option value="' + RealtorStorage.PROPERTY_STATUS.MAINTENANCE + '">En mantenimiento</option>' +
      '</select></div>';
    html += '<div class="form__actions">' +
      '<a href="properties.html" class="btn btn--ghost">Cancelar</a>' +
      '<button type="submit" class="btn btn--primary">' + RealtorUI.ICONS.plus + ' Guardar propiedad</button>' +
      '</div>';
    html += '</form>';

    main.innerHTML = html;
  }

  function handleAddProperty(event) {
    event.preventDefault();
    var form = document.getElementById('property-form');
    var data = {
      title: form.title.value,
      address: form.address.value,
      price: form.price.value,
      bedrooms: form.bedrooms.value,
      bathrooms: form.bathrooms.value,
      description: form.description.value,
      image: form.image.value,
      status: form.status.value
    };

    var errors = RealtorProperties.validate(data);
    if (errors.length > 0) {
      alert('Errores:\n' + errors.join('\n'));
      return false;
    }

    var prop = RealtorProperties.create(data);
    RealtorStorage.setFlash('Propiedad "' + prop.title + '" creada exitosamente.');
    window.location.href = 'properties.html';
    return false;
  }

  // --- Edit property ---

  function renderEditProperty() {
    RealtorUI.mountShell('properties');
    var main = document.getElementById('main-content');
    if (!main) return;

    var id = getQueryParam('id');
    var prop = RealtorProperties.getById(id);
    if (!prop) {
      main.innerHTML = RealtorUI.renderAlert('Propiedad no encontrada.', 'error');
      return;
    }

    var html = '';
    html += RealtorUI.renderFlash();
    html += RealtorUI.renderPageHeader('Editar propiedad', prop.title, 'properties.html');

    html += '<form class="form" id="edit-property-form" onsubmit="return RealtorApp.handleEditProperty(event, \'' + prop.id + '\')">';
    html += RealtorUI.renderFormField('Título', 'title', 'text', prop.title, true);
    html += RealtorUI.renderFormField('Dirección', 'address', 'text', prop.address, true);
    html += RealtorUI.renderFormField('Precio mensual (MXN)', 'price', 'number', String(prop.price), true);
    html += RealtorUI.renderFormField('Recámaras', 'bedrooms', 'number', String(prop.bedrooms), true);
    html += RealtorUI.renderFormField('Baños', 'bathrooms', 'number', String(prop.bathrooms), true);
    html += RealtorUI.renderFormField('Descripción', 'description', 'textarea', prop.description, false);
    html += RealtorUI.renderFormField('URL de imagen (opcional)', 'image', 'text', prop.image || '', false, 'https://ejemplo.com/imagen.jpg');

    var statusOptions = '';
    var statuses = [RealtorStorage.PROPERTY_STATUS.AVAILABLE, RealtorStorage.PROPERTY_STATUS.RENTED, RealtorStorage.PROPERTY_STATUS.MAINTENANCE];
    var statusLabels = ['Disponible', 'Rentada', 'En mantenimiento'];
    for (var s = 0; s < statuses.length; s++) {
      var sel = prop.status === statuses[s] ? ' selected' : '';
      statusOptions += '<option value="' + statuses[s] + '"' + sel + '>' + statusLabels[s] + '</option>';
    }
    html += '<div class="form__group"><label class="form__label" for="status">Estado</label>' +
      '<select class="form__input form__select" id="status" name="status">' + statusOptions + '</select></div>';

    html += '<div class="form__actions">' +
      '<a href="properties.html" class="btn btn--ghost">Cancelar</a>' +
      '<button type="submit" class="btn btn--primary">' + RealtorUI.ICONS.check + ' Guardar cambios</button>' +
      '</div>';
    html += '</form>';

    main.innerHTML = html;
  }

  function handleEditProperty(event, id) {
    event.preventDefault();
    var form = document.getElementById('edit-property-form');
    var data = {
      title: form.title.value,
      address: form.address.value,
      price: form.price.value,
      bedrooms: form.bedrooms.value,
      bathrooms: form.bathrooms.value,
      description: form.description.value,
      image: form.image.value,
      status: form.status.value
    };

    var errors = RealtorProperties.validate(data);
    if (errors.length > 0) {
      alert('Errores:\n' + errors.join('\n'));
      return false;
    }

    RealtorUI.confirmAction('¿Guardar los cambios en esta propiedad?', function () {
      RealtorProperties.update(id, data);
      RealtorStorage.setFlash('Propiedad actualizada exitosamente.');
      window.location.href = 'properties.html';
    });
    return false;
  }

  // --- Delete property ---

  function deleteProperty(id) {
    RealtorUI.confirmAction('¿Estás seguro de eliminar esta propiedad? Esta acción no se puede deshacer.', function () {
      RealtorProperties.remove(id);
      RealtorStorage.setFlash('Propiedad eliminada.');
      window.location.reload();
    });
  }

  // --- Tenants list ---

  function renderTenantsList() {
    RealtorUI.mountShell('tenants');
    var main = document.getElementById('main-content');
    if (!main) return;

    var searchQuery = getQueryParam('search') || '';
    var tenants = RealtorTenants.listTenants(searchQuery);

    var html = '';
    html += RealtorUI.renderFlash();
    html += RealtorUI.renderPageHeader('Inquilinos', tenants.length + ' inquilinos' + (searchQuery ? ' encontrados' : ' registrados'), null);

    // Search bar + add button
    html += '<div class="filter-bar">' +
      '<a href="add-tenant.html" class="btn btn--primary">' + RealtorUI.ICONS.plus + ' Nuevo inquilino</a>' +
      '<div class="filter-bar__search">' +
      '<input type="text" class="form__input" id="tenant-search" placeholder="Buscar por nombre..." value="' + searchQuery + '" onkeydown="if(event.key===\'Enter\')RealtorApp.searchTenants(this.value)">' +
      '<button class="btn btn--ghost" onclick="RealtorApp.searchTenants(document.getElementById(\'tenant-search\').value)">Buscar</button>' +
      '</div>' +
      '</div>';

    html += '<div class="card-grid">';
    if (tenants.length === 0) {
      html += RealtorUI.renderEmptyState(RealtorUI.ICONS.users, searchQuery ? 'No se encontraron inquilinos con ese nombre.' : 'No hay inquilinos registrados.');
    } else {
      for (var i = 0; i < tenants.length; i++) {
        html += RealtorUI.renderTenantCard(tenants[i]);
      }
    }
    html += '</div>';

    main.innerHTML = html;
  }

  function searchTenants(query) {
    if (query && query.trim()) {
      window.location.href = 'tenants.html?search=' + encodeURIComponent(query.trim());
    } else {
      window.location.href = 'tenants.html';
    }
  }

  // --- Add tenant ---

  function renderAddTenant() {
    RealtorUI.mountShell('add-property');
    var main = document.getElementById('main-content');
    if (!main) return;

    var html = '';
    html += RealtorUI.renderFlash();
    html += RealtorUI.renderPageHeader('Nuevo inquilino', 'Registra un nuevo inquilino en el sistema', 'tenants.html');

    html += '<form class="form" id="tenant-form" onsubmit="return RealtorApp.handleAddTenant(event)">';
    html += RealtorUI.renderFormField('Nombre completo', 'name', 'text', '', true, 'Ej: María García López');
    html += RealtorUI.renderFormField('Email', 'email', 'email', '', true, 'Ej: maria@email.com');
    html += RealtorUI.renderFormField('Teléfono', 'phone', 'text', '', true, 'Ej: 55-1234-5678');
    html += RealtorUI.renderFormField('Documento de identidad', 'documentId', 'text', '', true, 'Ej: ID-MGL-001');
    html += RealtorUI.renderFormField('Notas', 'notes', 'textarea', '', false, 'Notas adicionales...');
    html += '<div class="form__actions">' +
      '<a href="tenants.html" class="btn btn--ghost">Cancelar</a>' +
      '<button type="submit" class="btn btn--primary">' + RealtorUI.ICONS.plus + ' Guardar inquilino</button>' +
      '</div>';
    html += '</form>';

    main.innerHTML = html;
  }

  function handleAddTenant(event) {
    event.preventDefault();
    var form = document.getElementById('tenant-form');
    var data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      documentId: form.documentId.value,
      notes: form.notes.value
    };

    var errors = RealtorTenants.validate(data);
    if (errors.length > 0) {
      alert('Errores:\n' + errors.join('\n'));
      return false;
    }

    var tenant = RealtorTenants.create(data);
    RealtorStorage.setFlash('Inquilino "' + tenant.name + '" creado exitosamente.');
    window.location.href = 'tenants.html';
    return false;
  }

  // --- Edit tenant ---

  function renderEditTenant() {
    RealtorUI.mountShell('properties');
    var main = document.getElementById('main-content');
    if (!main) return;

    var id = getQueryParam('id');
    var tenant = RealtorTenants.getById(id);
    if (!tenant) {
      main.innerHTML = RealtorUI.renderAlert('Inquilino no encontrado.', 'error');
      return;
    }

    var html = '';
    html += RealtorUI.renderFlash();
    html += RealtorUI.renderPageHeader('Editar inquilino', tenant.name, 'tenants.html');

    html += '<form class="form" id="edit-tenant-form" onsubmit="return RealtorApp.handleEditTenant(event, \'' + tenant.id + '\')">';
    html += RealtorUI.renderFormField('Nombre completo', 'name', 'text', tenant.name, true);
    html += RealtorUI.renderFormField('Email', 'email', 'email', tenant.email, true);
    html += RealtorUI.renderFormField('Teléfono', 'phone', 'text', tenant.phone, true);
    html += RealtorUI.renderFormField('Documento de identidad', 'documentId', 'text', tenant.documentId, true);
    html += RealtorUI.renderFormField('Notas', 'notes', 'textarea', tenant.notes, false);
    html += '<div class="form__actions">' +
      '<a href="tenants.html" class="btn btn--ghost">Cancelar</a>' +
      '<button type="submit" class="btn btn--primary">' + RealtorUI.ICONS.check + ' Guardar cambios</button>' +
      '</div>';
    html += '</form>';

    main.innerHTML = html;
  }

  function handleEditTenant(event, id) {
    event.preventDefault();
    var form = document.getElementById('edit-tenant-form');
    var data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      documentId: form.documentId.value,
      notes: form.notes.value
    };

    var errors = RealtorTenants.validate(data, id);
    if (errors.length > 0) {
      alert('Errores:\n' + errors.join('\n'));
      return false;
    }

    RealtorUI.confirmAction('¿Guardar los cambios en este inquilino?', function () {
      RealtorTenants.update(id, data);
      RealtorStorage.setFlash('Inquilino actualizado exitosamente.');
      window.location.href = 'tenants.html';
    });
    return false;
  }

  function deleteTenant(id) {
    RealtorUI.confirmAction('¿Estás seguro de eliminar este inquilino? Esta acción no se puede deshacer.', function () {
      RealtorTenants.remove(id);
      RealtorStorage.setFlash('Inquilino eliminado.');
      window.location.reload();
    });
  }

  // --- Rent property ---

  function renderRentProperty() {
    RealtorUI.mountShell('rent-property');
    var main = document.getElementById('main-content');
    if (!main) return;

    var properties = RealtorProperties.getAll();
    var tenants = RealtorTenants.getAll();
    var preselectedId = getQueryParam('id');

    var html = '';
    html += RealtorUI.renderFlash();
    html += RealtorUI.renderPageHeader('Registrar renta', 'Asigna una propiedad a un inquilino', '../index.html');

    // Property context card (shown when property is selected)
    html += '<div id="property-context" style="margin-bottom: 1.5rem; display:none;"></div>';

    // Active contract warning
    html += '<div id="active-contract-warning" style="margin-bottom: 1.5rem; display:none;"></div>';

    html += '<form class="form" id="rental-form" onsubmit="return RealtorApp.handleAddRental(event)">';

    var propOptions = '<option value="">Selecciona una propiedad...</option>';
    for (var p = 0; p < properties.length; p++) {
      var sel = preselectedId === properties[p].id ? ' selected' : '';
      propOptions += '<option value="' + properties[p].id + '"' + sel + '>' + properties[p].title + ' (' + properties[p].status + ')</option>';
    }
    html += '<div class="form__group"><label class="form__label" for="propertyId">Propiedad <span class="form__required">*</span></label>' +
      '<select class="form__input form__select" id="propertyId" name="propertyId" required onchange="RealtorApp.onPropertyChange(this.value)">' + propOptions + '</select></div>';

    var tenantOptions = '<option value="">Selecciona un inquilino...</option>';
    for (var t = 0; t < tenants.length; t++) {
      tenantOptions += '<option value="' + tenants[t].id + '">' + tenants[t].name + '</option>';
    }
    html += '<div class="form__group"><label class="form__label" for="tenantId">Inquilino <span class="form__required">*</span></label>' +
      '<select class="form__input form__select" id="tenantId" name="tenantId" required>' + tenantOptions + '</select></div>';

    html += RealtorUI.renderFormField('Fecha de inicio', 'startDate', 'date', '', true);
    html += RealtorUI.renderFormField('Fecha de fin', 'endDate', 'date', '', true);
    html += RealtorUI.renderFormField('Monto mensual (MXN)', 'rentAmount', 'number', '', true, 'Ej: 8500');

    var contractStatusOptions = '';
    var cStatuses = [RealtorStorage.CONTRACT_STATUS.ACTIVE, RealtorStorage.CONTRACT_STATUS.PENDIENTE, RealtorStorage.CONTRACT_STATUS.FINALIZADO];
    var cLabels = ['Activo', 'Pendiente', 'Finalizado'];
    for (var c = 0; c < cStatuses.length; c++) {
      contractStatusOptions += '<option value="' + cStatuses[c] + '">' + cLabels[c] + '</option>';
    }
    html += '<div class="form__group"><label class="form__label" for="contractStatus">Estado del contrato</label>' +
      '<select class="form__input form__select" id="contractStatus" name="contractStatus">' + contractStatusOptions + '</select></div>';

    html += '<div class="form__actions">' +
      '<a href="index.html" class="btn btn--ghost">Cancelar</a>' +
      '<button type="submit" class="btn btn--primary">' + RealtorUI.ICONS.check + ' Registrar renta</button>' +
      '</div>';
    html += '</form>';

    main.innerHTML = html;

    // Trigger property change if preselected
    if (preselectedId) {
      onPropertyChange(preselectedId);
    }
  }

  function onPropertyChange(propertyId) {
    var contextEl = document.getElementById('property-context');
    var warningEl = document.getElementById('active-contract-warning');
    if (!contextEl || !warningEl) return;

    var prop = RealtorProperties.getById(propertyId);
    if (!prop) {
      contextEl.style.display = 'none';
      warningEl.style.display = 'none';
      return;
    }

    // Show property context
    contextEl.innerHTML = RealtorUI.renderPropertyCard(prop);
    contextEl.style.display = 'block';

    // Check for active contracts
    var rentals = RealtorRentals.getRentalsByProperty(propertyId);
    var hasActive = false;
    for (var i = 0; i < rentals.length; i++) {
      if (rentals[i].contractStatus === RealtorStorage.CONTRACT_STATUS.ACTIVE) {
        hasActive = true;
        break;
      }
    }

    if (hasActive) {
      warningEl.innerHTML = RealtorUI.renderAlert('Esta propiedad ya tiene un contrato activo. Registrar una nueva renta podría generar inconsistencias.', 'error');
      warningEl.style.display = 'block';
    } else {
      warningEl.style.display = 'none';
    }
  }

  function handleAddRental(event) {
    event.preventDefault();
    var form = document.getElementById('rental-form');
    var data = {
      propertyId: form.propertyId.value,
      tenantId: form.tenantId.value,
      startDate: form.startDate.value,
      endDate: form.endDate.value,
      rentAmount: form.rentAmount.value,
      contractStatus: form.contractStatus.value
    };

    var errors = RealtorRentals.validate(data);
    if (errors.length > 0) {
      alert('Errores:\n' + errors.join('\n'));
      return false;
    }

    RealtorUI.confirmAction('¿Confirmar el registro de esta renta?', function () {
      var rental = RealtorRentals.create(data);
      RealtorStorage.setFlash('Renta registrada exitosamente.');
      window.location.href = 'index.html';
    });
    return false;
  }

  // --- Public API ---

  return {
    init: init,
    renderDashboard: renderDashboard,
    renderPropertiesList: renderPropertiesList,
    renderAddProperty: renderAddProperty,
    handleAddProperty: handleAddProperty,
    renderEditProperty: renderEditProperty,
    handleEditProperty: handleEditProperty,
    deleteProperty: deleteProperty,
    renderTenantsList: renderTenantsList,
    renderAddTenant: renderAddTenant,
    handleAddTenant: handleAddTenant,
    renderEditTenant: renderEditTenant,
    handleEditTenant: handleEditTenant,
    deleteTenant: deleteTenant,
    renderRentProperty: renderRentProperty,
    handleAddRental: handleAddRental,
    onPropertyChange: onPropertyChange,
    filterByStatus: filterByStatus,
    searchTenants: searchTenants
  };
})();
