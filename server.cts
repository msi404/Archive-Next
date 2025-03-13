/* eslint-disable @typescript-eslint/ban-ts-comment */
import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;
//@ts-expect-error
const app = next( { dev, hostname, port } );
const handle = app.getRequestHandler();

app.prepare().then( () =>
{
	createServer( async ( req, res ) =>
	{
		try
		{
			//@ts-expect-error
			const parsedUrl = parse( req.url, true );
			const { pathname, query } = parsedUrl;
			if ( pathname === '/' )
			{
				await app.render( req, res, '/', query );
			} else
			{
				await handle( req, res, parsedUrl );
			}
		} catch ( err )
		{
			console.error( 'Error occurred handling', req.url, err );
			res.statusCode = 500;
			res.end( 'internal server error' );
		}
	} ).once( 'error', ( err ) =>
	{
		console.log( err );
		process.exit( 1 );
	} ).listen( port, () =>
	{
		console.log( `> Ready on http://${ hostname }:${ port }` );
	} );
} );