// Geração e Download Direto de PDF sem abrir janela de impressão
window.downloadDailyPDF = function(date, barName, userName, activeProducts, recordForFn, entradaTotalFn, disponivelFn, saidaFn, totalVendidoFn, dayTotals, fmtMTFn) {
  var container = document.createElement('div');
  container.style.padding = '24px';
  container.style.background = '#FFFFFF';
  container.style.color = '#221A12';
  container.style.fontFamily = 'sans-serif';
  
  var rowsHtml = '';
  for (var i = 0; i < activeProducts.length; i++) {
    var p = activeProducts[i];
    var rec = recordForFn(p.id, date);
    var ent = entradaTotalFn(rec);
    var disp = disponivelFn(rec);
    var rem = (rec.remanescente !== null && rec.remanescente !== undefined) ? rec.remanescente : '—';
    var sai = saidaFn(rec);
    var tot = totalVendidoFn(rec, p);
    
    rowsHtml += '<tr style="border-bottom:1px solid #DDD;">' +
      '<td style="padding:6px 8px;"><b>' + p.name + '</b></td>' +
      '<td style="padding:6px 8px;">' + (p.price ? fmtMTFn(p.price) : '—') + '</td>' +
      '<td style="padding:6px 8px; font-family:monospace;">' + rec.stockInicial + '</td>' +
      '<td style="padding:6px 8px;">' + ent + '</td>' +
      '<td style="padding:6px 8px; font-family:monospace;">' + disp + '</td>' +
      '<td style="padding:6px 8px;">' + rem + '</td>' +
      '<td style="padding:6px 8px; font-family:monospace;">' + (sai !== null ? sai : '—') + '</td>' +
      '<td style="padding:6px 8px; font-weight:bold;">' + (tot !== null ? fmtMTFn(tot) : '—') + '</td>' +
    '</tr>';
  }

  var totals = dayTotals(date);

  container.innerHTML = 
    '<div style="display:flex; justify-content:space-between; align-items:flex-end; border-bottom:3px solid #D4833E; padding-bottom:10px; margin-bottom:12px;">' +
      '<div>' +
        '<h1 style="font-size:22px; font-weight:800; color:#221A12; margin:0;">' + barName + '</h1>' +
        '<p style="font-size:11px; color:#7A6F60; margin:3px 0 0 0;">Relatório de Controlo Diário de Stock & Vendas</p>' +
      '</div>' +
      '<div style="text-align:right;">' +
        '<p style="font-size:11px; text-transform:uppercase; color:#7A6F60; margin:0;">Data do Controlo</p>' +
        '<b style="font-size:15px; color:#221A12; font-family:monospace;">' + date + '</b>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex; gap:16px; background:#F1EAE0; padding:8px 12px; border-radius:6px; font-size:12px; margin-bottom:12px;">' +
      '<div>Operador: <b>' + userName + '</b></div>' +
      '<div style="margin-left:auto;">Gerado em: <b>' + (new Date().toLocaleString('pt-MZ')) + '</b></div>' +
    '</div>' +
    '<div style="display:flex; gap:12px; margin-bottom:12px;">' +
      '<div style="flex:1; border:1px solid #DDD; border-radius:8px; padding:8px 12px;">' +
        '<span style="font-size:10px; text-transform:uppercase; color:#7A6F60; display:block;">Total Unidades Vendidas</span>' +
        '<b style="font-size:18px; color:#B9662F; font-family:monospace;">' + totals.totalUnidades + '</b>' +
      '</div>' +
      '<div style="flex:1; border:1px solid #DDD; border-radius:8px; padding:8px 12px;">' +
        '<span style="font-size:10px; text-transform:uppercase; color:#7A6F60; display:block;">Total Vendas do Dia</span>' +
        '<b style="font-size:18px; color:#16A34A; font-family:monospace;">' + fmtMTFn(totals.totalVendas) + '</b>' +
      '</div>' +
    '</div>' +
    '<table style="width:100%; border-collapse:collapse; margin-top:10px;">' +
      '<thead>' +
        '<tr style="background:#221A12; color:#FFF; font-size:10.5px; text-transform:uppercase;">' +
          '<th style="padding:6px 8px; text-align:left;">Produto</th><th style="padding:6px 8px; text-align:left;">Preço</th><th style="padding:6px 8px; text-align:left;">Inicial</th><th style="padding:6px 8px; text-align:left;">Entrada</th><th style="padding:6px 8px; text-align:left;">Disponível</th><th style="padding:6px 8px; text-align:left;">Remanescente</th><th style="padding:6px 8px; text-align:left;">Saída</th><th style="padding:6px 8px; text-align:left;">Total Venda</th>' +
        '</tr>' +
      '</thead>' +
      '<tbody>' +
        (rowsHtml || '<tr><td colspan="8" style="text-align:center; padding:16px;">Sem produtos registados.</td></tr>') +
      '</tbody>' +
    '</table>';

  document.body.appendChild(container);

  var filename = 'Controlo_Diario_' + (barName.replace(/\s+/g, '_')) + '_' + date + '.pdf';
  var opt = {
    margin:       10,
    filename:     filename,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  if (window.html2pdf) {
    window.html2pdf().set(opt).from(container).save().then(function() {
      if (container.parentNode) document.body.removeChild(container);
    }).catch(function(e) {
      if (container.parentNode) document.body.removeChild(container);
    });
  } else {
    window.print();
    if (container.parentNode) document.body.removeChild(container);
  }
};

window.downloadReportPDF = function(barName, userName, rangeText, salesRows, totalVendas, totalUnidades, fmtMTFn) {
  var container = document.createElement('div');
  container.style.padding = '24px';
  container.style.background = '#FFFFFF';
  container.style.color = '#221A12';
  container.style.fontFamily = 'sans-serif';

  var rowsHtml = '';
  for (var i = 0; i < salesRows.length; i++) {
    var r = salesRows[i];
    rowsHtml += '<tr style="border-bottom:1px solid #DDD;">' +
      '<td style="padding:6px 8px; font-family:monospace;">' + r.date + '</td>' +
      '<td style="padding:6px 8px;"><b>' + r.product + '</b></td>' +
      '<td style="padding:6px 8px; font-family:monospace;">' + r.saida + '</td>' +
      '<td style="padding:6px 8px;">' + (r.price ? fmtMTFn(r.price) : '—') + '</td>' +
      '<td style="padding:6px 8px; font-weight:bold;">' + (r.total ? fmtMTFn(r.total) : '—') + '</td>' +
    '</tr>';
  }

  container.innerHTML = 
    '<div style="display:flex; justify-content:space-between; align-items:flex-end; border-bottom:3px solid #D4833E; padding-bottom:10px; margin-bottom:12px;">' +
      '<div>' +
        '<h1 style="font-size:22px; font-weight:800; color:#221A12; margin:0;">' + barName + '</h1>' +
        '<p style="font-size:11px; color:#7A6F60; margin:3px 0 0 0;">Relatório Consolidado de Vendas</p>' +
      '</div>' +
      '<div style="text-align:right;">' +
        '<p style="font-size:11px; text-transform:uppercase; color:#7A6F60; margin:0;">Período</p>' +
        '<b style="font-size:14px; color:#221A12;">' + rangeText + '</b>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex; gap:16px; background:#F1EAE0; padding:8px 12px; border-radius:6px; font-size:12px; margin-bottom:12px;">' +
      '<div>Operador: <b>' + userName + '</b></div>' +
      '<div style="margin-left:auto;">Gerado em: <b>' + (new Date().toLocaleString('pt-MZ')) + '</b></div>' +
    '</div>' +
    '<div style="display:flex; gap:12px; margin-bottom:12px;">' +
      '<div style="flex:1; border:1px solid #DDD; border-radius:8px; padding:8px 12px;">' +
        '<span style="font-size:10px; text-transform:uppercase; color:#7A6F60; display:block;">Total Unidades Vendidas</span>' +
        '<b style="font-size:18px; color:#B9662F; font-family:monospace;">' + totalUnidades + '</b>' +
      '</div>' +
      '<div style="flex:1; border:1px solid #DDD; border-radius:8px; padding:8px 12px;">' +
        '<span style="font-size:10px; text-transform:uppercase; color:#7A6F60; display:block;">Volume de Vendas</span>' +
        '<b style="font-size:18px; color:#16A34A; font-family:monospace;">' + fmtMTFn(totalVendas) + '</b>' +
      '</div>' +
    '</div>' +
    '<table style="width:100%; border-collapse:collapse; margin-top:10px;">' +
      '<thead>' +
        '<tr style="background:#221A12; color:#FFF; font-size:10.5px; text-transform:uppercase;">' +
          '<th style="padding:6px 8px; text-align:left;">Data</th><th style="padding:6px 8px; text-align:left;">Produto</th><th style="padding:6px 8px; text-align:left;">Saída (Qtd)</th><th style="padding:6px 8px; text-align:left;">Preço Unitário</th><th style="padding:6px 8px; text-align:left;">Total</th>' +
        '</tr>' +
      '</thead>' +
      '<tbody>' +
        (rowsHtml || '<tr><td colspan="5" style="text-align:center; padding:16px;">Sem vendas registadas no período.</td></tr>') +
      '</tbody>' +
    '</table>';

  document.body.appendChild(container);

  var filename = 'Relatorio_Vendas_' + (barName.replace(/\s+/g, '_')) + '.pdf';
  var opt = {
    margin:       10,
    filename:     filename,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  if (window.html2pdf) {
    window.html2pdf().set(opt).from(container).save().then(function() {
      if (container.parentNode) document.body.removeChild(container);
    }).catch(function(e) {
      if (container.parentNode) document.body.removeChild(container);
    });
  } else {
    window.print();
    if (container.parentNode) document.body.removeChild(container);
  }
};
