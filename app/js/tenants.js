/* global RealtorStorage */

var RealtorTenants = (function () {
  'use strict';

  function getAll() {
    return RealtorStorage.getTenants();
  }

  function getById(id) {
    return RealtorStorage.getTenantById(id);
  }

  function create(data) {
    var tenant = {
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      documentId: data.documentId || '',
      notes: data.notes || ''
    };
    return RealtorStorage.saveTenant(tenant);
  }

  function update(id, data) {
    var existing = RealtorStorage.getTenantById(id);
    if (!existing) return null;

    existing.name = data.name || existing.name;
    existing.email = data.email !== undefined ? data.email : existing.email;
    existing.phone = data.phone !== undefined ? data.phone : existing.phone;
    existing.documentId = data.documentId !== undefined ? data.documentId : existing.documentId;
    existing.notes = data.notes !== undefined ? data.notes : existing.notes;

    return RealtorStorage.saveTenant(existing);
  }

  function remove(id) {
    RealtorStorage.deleteTenant(id);
  }

  function validate(data, excludeId) {
    var errors = [];
    if (!data.name || data.name.trim() === '') errors.push('El nombre es obligatorio.');
    if (!data.email || data.email.trim() === '') errors.push('El email es obligatorio.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('El email no tiene un formato válido.');
    if (!data.phone || data.phone.trim() === '') errors.push('El teléfono es obligatorio.');
    if (!data.documentId || data.documentId.trim() === '') errors.push('El documento de identidad es obligatorio.');
    else {
      var existing = findByDocumentId(data.documentId);
      if (existing && existing.id !== excludeId) errors.push('El documento de identidad ya está registrado.');
    }
    return errors;
  }

  function findByDocumentId(documentId) {
    var list = getAll();
    for (var i = 0; i < list.length; i++) {
      if (list[i].documentId === documentId) return list[i];
    }
    return null;
  }

  function listTenants(search) {
    var list = getAll();
    if (!search) return list;
    var q = search.toLowerCase();
    return list.filter(function (t) {
      return t.name.toLowerCase().indexOf(q) !== -1;
    });
  }

  return {
    getAll: getAll,
    getById: getById,
    create: create,
    update: update,
    remove: remove,
    validate: validate,
    findByDocumentId: findByDocumentId,
    listTenants: listTenants
  };
})();
