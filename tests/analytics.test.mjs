import {test} from 'node:test';import assert from 'node:assert/strict';import {generate,analyze} from '../src/analytics.mjs';
test('deterministic generation and valid funnel',()=>{assert.deepEqual(generate(),generate());assert.ok(generate().every(u=>!u.paid||u.activated));});
test('known funnel denominators',()=>{const r=analyze([{cohort:0,activated:true,paid:true,active:[0,1]},{cohort:0,activated:true,paid:false,active:[0]},{cohort:0,activated:false,paid:false,active:[0]}],1);assert.deepEqual(r.funnel.map(x=>x.conversion),[100,66.7,50]);assert.deepEqual(r.cohorts[0].retention,[100,33.3]);});
test('future months censored and empty cohorts undefined',()=>{const r=analyze([{cohort:1,active:[1]}],1);assert.deepEqual(r.cohorts[1].retention,[100,null]);assert.deepEqual(r.cohorts[0].retention,[null,null]);});
test('cutoff excludes future signups',()=>assert.equal(analyze(generate(600),2).funnel[0].count,300));
