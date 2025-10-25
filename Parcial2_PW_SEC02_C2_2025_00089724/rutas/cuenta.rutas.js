const express = require('express');
const router = express.Router();
const {
  handleCuentasRequest,
  getCuentaById,
  getTotalBalance
} = require('../controladores/cuenta.controladores');

router.get('/cuentas', handleCuentasRequest);

router.get('/cuenta/:id', getCuentaById);

router.get('/cuentasBalance', getTotalBalance);

module.exports = router;