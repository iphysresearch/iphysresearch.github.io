/* v1.8 scientific inference stratification.
 * The browser may label and audit results. Strict Bayesian results are accepted
 * only when a controlled API response satisfies the contract documented in
 * api/controlled_inference_contract18.json.
 */
(function(root){
  'use strict';
  const finite=Number.isFinite;
  const VERSION='1.8.0';
  const CONTRACT='gwlab.controlled-inference.v1';
  const LEVELS=Object.freeze({
    teaching_approximation:Object.freeze({strict:false,label:'教学近似',basis:'grid or simplified model',disclaimer:'用于可视化与操作练习，不能作为严格后验。'}),
    pooled_summary:Object.freeze({strict:false,label:'等权 pooled summary',basis:'equal-weight concatenation of preview rows',disclaimer:'只描述样本汇总，不代表联合似然。'}),
    sample_grid_consensus:Object.freeze({strict:false,label:'sample-grid consensus',basis:'geometric consensus on a sample grid',disclaimer:'只表示网格共识近似，不等同于 HEALPix 或贝叶斯联合后验。'}),
    strict_bayesian:Object.freeze({strict:true,label:'严格 Bayesian 后验',basis:'controlled likelihood API',disclaimer:'只有受控 API 返回并通过 likelihood 审计后才可使用。'})
  });
  const levelKeys=Object.keys(LEVELS);
  const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
  const num=(v,d=NaN)=>{const n=Number(v);return finite(n)?n:d};
  const ok=(name,passed,detail={})=>({name,passed:!!passed,detail});
  const fail=(name,detail)=>ok(name,false,detail);
  function classify(method, source={}){
    const m=String(method||source.method||'').toLowerCase();
    if(m.includes('strict')||m.includes('bayes')||source.contract===CONTRACT||source.access==='controlled') return 'strict_bayesian';
    if(m.includes('consensus')||m.includes('grid')) return 'sample_grid_consensus';
    if(m.includes('pool')||m.includes('concat')||m.includes('equal')) return 'pooled_summary';
    return 'teaching_approximation';
  }
  function auditLikelihood(likelihood={}){
    const checks=[];
    checks.push(finite(num(likelihood.log_likelihood))?ok('finite_log_likelihood',true):fail('finite_log_likelihood',{value:likelihood.log_likelihood}));
    checks.push(finite(num(likelihood.prior_density))&&num(likelihood.prior_density)>=0?ok('finite_prior_density',true):fail('finite_prior_density',{value:likelihood.prior_density}));
    checks.push(finite(num(likelihood.posterior_density))&&num(likelihood.posterior_density)>=0?ok('finite_posterior_density',true):fail('finite_posterior_density',{value:likelihood.posterior_density}));
    const z=num(likelihood.normalization);
    checks.push(finite(z)&&z>0?ok('positive_normalization',true):fail('positive_normalization',{value:likelihood.normalization}));
    checks.push(typeof likelihood.normalization_method==='string'&&likelihood.normalization_method.length>0?ok('normalization_method',true):fail('normalization_method',{required:'documented evidence or quadrature method'}));
    checks.push(typeof likelihood.model_hash==='string'&&likelihood.model_hash.length>=16?ok('model_hash',true):fail('model_hash',{required:'immutable model hash'}));
    checks.push(typeof likelihood.data_hash==='string'&&likelihood.data_hash.length>=16?ok('data_hash',true):fail('data_hash',{required:'immutable data hash'}));
    const pass=checks.every(x=>x.passed);
    return {level:'strict_bayesian',passed:pass,checks,missing:checks.filter(x=>!x.passed).map(x=>x.name)};
  }
  function auditConvergence(diag={}){
    const rhat=num(diag.max_rhat),ess=num(diag.min_ess),chains=num(diag.chains),draws=num(diag.post_warmup_draws);
    const checks=[
      finite(rhat)&&rhat<=1.01?ok('rhat',true,{value:rhat,threshold:1.01}):fail('rhat',{value:rhat,threshold:1.01}),
      finite(ess)&&ess>=400?ok('bulk_tail_ess',true,{value:ess,threshold:400}):fail('bulk_tail_ess',{value:ess,threshold:400}),
      finite(chains)&&chains>=2?ok('chains',true,{value:chains,threshold:2}):fail('chains',{value:chains,threshold:2}),
      finite(draws)&&draws>=1000?ok('post_warmup_draws',true,{value:draws,threshold:1000}):fail('post_warmup_draws',{value:draws,threshold:1000})
    ];
    return {passed:checks.every(x=>x.passed),checks};
  }
  function auditCoverage(calibration={}){
    const n=num(calibration.n_injections),covered=num(calibration.covered),level=num(calibration.credible_level);
    const observed=n>0&&covered>=0&&covered<=n?covered/n:NaN;
    const tolerance=finite(num(calibration.tolerance))?num(calibration.tolerance):0.05;
    const pass=finite(observed)&&finite(level)&&Math.abs(observed-level)<=tolerance;
    return {passed:pass,observed,expected:level,tolerance,n_injections:n,covered,check:pass?ok('coverage',true,{observed,expected:level,tolerance}):fail('coverage',{observed,expected:level,tolerance})};
  }
  function auditCalibration(calibration={}){
    const ppc=num(calibration.ppc_pvalue),ks=num(calibration.ks_pvalue),checks=[];
    if(finite(ppc)) checks.push(ppc>=0.01&&ppc<=0.99?ok('ppc_pvalue',true,{value:ppc}):fail('ppc_pvalue',{value:ppc}));
    else checks.push(fail('ppc_pvalue',{required:true}));
    if(finite(ks)) checks.push(ks>=0.01?ok('ks_pvalue',true,{value:ks}):fail('ks_pvalue',{value:ks}));
    else checks.push(fail('ks_pvalue',{required:true}));
    return {passed:checks.every(x=>x.passed),checks};
  }
  function auditInjectionRecovery(recovery={}){
    const n=num(recovery.n_injections),recovered=num(recovery.recovered),snr=num(recovery.min_network_snr),threshold=num(recovery.snr_threshold,8);
    const fraction=n>0&&recovered>=0&&recovered<=n?recovered/n:NaN;
    const checks=[finite(fraction)&&fraction>=num(recovery.min_recovery_fraction,.9)?ok('recovery_fraction',true,{fraction}):fail('recovery_fraction',{fraction,required:num(recovery.min_recovery_fraction,.9)}),finite(snr)&&snr>=threshold?ok('snr_threshold',true,{snr,threshold}):fail('snr_threshold',{snr,threshold})];
    return {passed:checks.every(x=>x.passed),fraction,n_injections:n,recovered,checks};
  }
  function audit(payload={}){
    const level=levelKeys.includes(payload.level)?payload.level:classify(payload.method,payload.source);
    const meta=LEVELS[level];
    const audits={};
    if(level==='strict_bayesian'){
      audits.likelihood=auditLikelihood(payload.likelihood||{});
      audits.convergence=auditConvergence(payload.convergence||payload.diagnostics?.convergence||{});
      audits.coverage=auditCoverage(payload.coverage||payload.diagnostics?.coverage||{});
      audits.calibration=auditCalibration(payload.calibration||payload.diagnostics?.calibration||{});
      audits.injection_recovery=auditInjectionRecovery(payload.injection_recovery||payload.diagnostics?.injection_recovery||{});
    } else {
      if(payload.convergence) audits.convergence=auditConvergence(payload.convergence);
      if(payload.coverage) audits.coverage=auditCoverage(payload.coverage);
      if(payload.calibration) audits.calibration=auditCalibration(payload.calibration);
      if(payload.injection_recovery) audits.injection_recovery=auditInjectionRecovery(payload.injection_recovery);
    }
    const required=level==='strict_bayesian'?['likelihood','convergence','coverage','calibration','injection_recovery'].map(key=>audits[key]):[];
    const passed=required.every(x=>x&&x.passed);
    const status=level==='strict_bayesian'?(passed?'accepted':'rejected'):'descriptive';
    return {schema:'gwlab.inference-audit.v1',version:VERSION,level,label:meta.label,basis:meta.basis,disclaimer:meta.disclaimer,status,passed,audits,provenance:payload.provenance||null};
  }
  function acceptControlled(response={}){
    const errors=[];
    if(response.contract!==CONTRACT)errors.push('contract');
    if(response.access!=='controlled')errors.push('access');
    if(response.level!=='strict_bayesian')errors.push('level');
    if(!isObj(response.provenance)||!response.provenance.data_hash||!response.provenance.model_hash||!response.provenance.template_bank_hash||!response.provenance.api_run_id)errors.push('provenance');
    const report=audit({...response,level:'strict_bayesian'});
    if(!report.passed)errors.push('likelihood_audit');
    return {accepted:errors.length===0,errors,audit:report,response:errors.length?null:response};
  }
  const api={version:VERSION,contract:CONTRACT,levels:LEVELS,classify,auditLikelihood,auditConvergence,auditCoverage,auditCalibration,auditInjectionRecovery,audit,acceptControlled};
  root.GWLabInference18=api;
  if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
