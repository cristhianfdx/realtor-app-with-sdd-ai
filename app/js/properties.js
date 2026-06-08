/* global RealtorStorage */

var RealtorProperties = (function () {
  'use strict';

  function getAll() {
    return RealtorStorage.getProperties();
  }

  function getById(id) {
    return RealtorStorage.getPropertyById(id);
  }

  function create(data) {
    var prop = {
      title: data.title || '',
      address: data.address || '',
      price: Number(data.price) || 0,
      description: data.description || '',
      status: data.status || RealtorStorage.PROPERTY_STATUS.AVAILABLE,
      bedrooms: Number(data.bedrooms) || 0,
      bathrooms: Number(data.bathrooms) || 0,
      image: data.image || RealtorStorage.createSeedPhotoUrl(RealtorStorage.generateId())
    };
    return RealtorStorage.saveProperty(prop);
  }

  function update(id, data) {
    var existing = RealtorStorage.getPropertyById(id);
    if (!existing) return null;

    existing.title = data.title || existing.title;
    existing.address = data.address || existing.address;
    existing.price = data.price !== undefined ? Number(data.price) : existing.price;
    existing.description = data.description !== undefined ? data.description : existing.description;
    existing.status = data.status || existing.status;
    existing.bedrooms = data.bedrooms !== undefined ? Number(data.bedrooms) : existing.bedrooms;
    existing.bathrooms = data.bathrooms !== undefined ? Number(data.bathrooms) : existing.bathrooms;
    existing.image = data.image || existing.image;

    return RealtorStorage.saveProperty(existing);
  }

  function remove(id) {
    RealtorStorage.deleteProperty(id);
  }

  function validate(data) {
    var errors = [];
    if (!data.title || data.title.trim() === '') errors.push('El título es obligatorio.');
    if (!data.address || data.address.trim() === '') errors.push('La dirección es obligatoria.');
    if (!data.price || Number(data.price) <= 0) errors.push('El precio debe ser mayor a 0.');
    if (!data.bedrooms || Number(data.bedrooms) < 0) errors.push('El número de recámaras no puede ser negativo.');
    if (!data.bathrooms || Number(data.bathrooms) < 0) errors.push('El número de baños no puede ser negativo.');
    return errors;
  }

  function listByStatus(status) {
    if (!status) return getAll();
    var list = getAll();
    return list.filter(function (p) { return p.status === status; });
  }

  function countByStatus() {
    var list = getAll();
    var counts = {};
    counts[RealtorStorage.PROPERTY_STATUS.AVAILABLE] = 0;
    counts[RealtorStorage.PROPERTY_STATUS.RENTED] = 0;
    counts[RealtorStorage.PROPERTY_STATUS.MAINTENANCE] = 0;
    for (var i = 0; i < list.length; i++) {
      var s = list[i].status;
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
    listByStatus: listByStatus,
    countByStatus: countByStatus
  };
})();
