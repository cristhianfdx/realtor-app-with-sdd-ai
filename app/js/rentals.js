/* global RealtorStorage */

var RealtorRentals = (function () {
  'use strict';

  function getAll() {
    return RealtorStorage.getRentals();
  }

  function getById(id) {
    return RealtorStorage.getRentalById(id);
  }

  function create(data) {
    var rental = {
      propertyId: data.propertyId || '',
      tenantId: data.tenantId || '',
      startDate: data.startDate || '',
      endDate: data.endDate || '',
      rentAmount: Number(data.rentAmount) || 0,
      contractStatus: data.contractStatus || RealtorStorage.CONTRACT_STATUS.ACTIVE
    };
    var saved = RealtorStorage.saveRental(rental);

    // Update property status to 'rentada' if contract is active
    if (saved.contractStatus === RealtorStorage.CONTRACT_STATUS.ACTIVE) {
      var prop = RealtorStorage.getPropertyById(saved.propertyId);
      if (prop && prop.status !== RealtorStorage.PROPERTY_STATUS.RENTED) {
        prop.status = RealtorStorage.PROPERTY_STATUS.RENTED;
        RealtorStorage.saveProperty(prop);
      }
    }

    return saved;
  }

  function update(id, data) {
    var existing = RealtorStorage.getRentalById(id);
    if (!existing) return null;

    existing.propertyId = data.propertyId || existing.propertyId;
    existing.tenantId = data.tenantId || existing.tenantId;
    existing.startDate = data.startDate || existing.startDate;
    existing.endDate = data.endDate || existing.endDate;
    existing.rentAmount = data.rentAmount !== undefined ? Number(data.rentAmount) : existing.rentAmount;
    existing.contractStatus = data.contractStatus || existing.contractStatus;

    return RealtorStorage.saveRental(existing);
  }

  function remove(id) {
    RealtorStorage.deleteRental(id);
  }

  function validate(data) {
    var errors = [];
    if (!data.propertyId) errors.push('Debe seleccionar una propiedad.');
    if (!data.tenantId) errors.push('Debe seleccionar un inquilino.');
    if (!data.startDate) errors.push('La fecha de inicio es obligatoria.');
    if (!data.endDate) errors.push('La fecha de fin es obligatoria.');
    if (data.startDate && data.endDate && data.startDate >= data.endDate) {
      errors.push('La fecha de fin debe ser posterior a la fecha de inicio.');
    }
    if (!data.rentAmount || Number(data.rentAmount) <= 0) errors.push('El monto de renta debe ser mayor a 0.');
    return errors;
  }

  function getRentalsByProperty(propertyId) {
    var all = getAll();
    var result = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].propertyId === propertyId) result.push(all[i]);
    }
    return result;
  }

  function getRentalsByTenant(tenantId) {
    var all = getAll();
    var result = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].tenantId === tenantId) result.push(all[i]);
    }
    return result;
  }

  function countByStatus() {
    var list = getAll();
    var counts = {};
    counts[RealtorStorage.CONTRACT_STATUS.ACTIVE] = 0;
    counts[RealtorStorage.CONTRACT_STATUS.PENDIENTE] = 0;
    counts[RealtorStorage.CONTRACT_STATUS.FINALIZADO] = 0;
    for (var i = 0; i < list.length; i++) {
      var s = list[i].contractStatus;
      if (counts[s] !== undefined) counts[s]++;
    }
    return counts;
  }

  return {
    getAll: getAll,
    getById: getById,
    create: create,
    update: update,
    remove: remove,
    validate: validate,
    getRentalsByProperty: getRentalsByProperty,
    getRentalsByTenant: getRentalsByTenant,
    countByStatus: countByStatus
  };
})();
