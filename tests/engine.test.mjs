import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createEngineLoader,engineSources} from '../extras.mjs';
const api={Mii:{create(){}},MiiFormats:{},extractMiiFromAmiibo(){}};
test('local engine preferred and concurrent requests shared',async()=>{let calls=[];let engine=createEngineLoader(async p=>{calls.push(p);return api});let a=engine(),b=engine();assert.equal(a,b);assert.equal(await a,api);assert.deepEqual(calls,[engineSources[0]])});
test('missing local bundle falls back to pinned CDN',async()=>{let calls=[];let engine=createEngineLoader(async p=>{calls.push(p);if(p===engineSources[0])throw Error('404');return {default:api}});assert.equal((await engine()).Mii,api.Mii);assert.deepEqual(calls,engineSources.slice(0,2))});
test('incompatible bundle and blocked CDN fall back to mirror',async()=>{let calls=[];let engine=createEngineLoader(async p=>{calls.push(p);if(p===engineSources[0])return {};if(p===engineSources[1])throw Error('network');return api});assert.equal(await engine(),api);assert.deepEqual(calls,engineSources.slice(0,3))});
test('failed loads can be retried',async()=>{let online=false;let engine=createEngineLoader(async()=>{if(!online)throw Error('offline');return api});await assert.rejects(engine(),/No se pudo cargar MiiJS/);online=true;assert.equal(await engine(),api)});
