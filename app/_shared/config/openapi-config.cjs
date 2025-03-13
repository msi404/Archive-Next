/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
const config = {
	schemaFile: 'https://observer-api-v2.tatweer-dev.com/swagger/Main/swagger.json',
	apiFile: '../_lib/features/apiSlice.ts',
	apiImport: 'tatweerApi',
	outputFile: '../_services/observerApi.ts',
	exportName: 'observerApi',
	hooks: {queries: true, lazyQueries: true, mutations: true},
	
 };
 
 module.exports = config;
 