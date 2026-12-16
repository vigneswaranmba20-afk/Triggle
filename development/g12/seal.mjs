// Materialize a separate deployment copy. The unsealed directory is retained
// only for byte comparisons by the release verifier, outside the upload.
import {createCipheriv, createHash, randomBytes} from 'node:crypto';
import {readdir, readFile, writeFile, mkdir, rename} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';

export async function seal(root, reference, secret) {
  if (!secret || secret.length < 32) throw Error('Missing session signing key');
  const tree=resolve(root,'site/g12-preview/teacher');
  const key=createHash('sha256').update('grade12-assets-v1:'+secret).digest();
  await rename(tree,reference);
  for(const file of await readdir(reference,{recursive:true,withFileTypes:true})){
    if(!file.isFile())continue;
    const name=resolve(file.parentPath,file.name).slice(resolve(reference).length+1);
    const nonce=randomBytes(12);
    const cipher=createCipheriv('aes-256-gcm',key,nonce);
    cipher.setAAD(Buffer.from(name));
    const bytes=await readFile(resolve(reference,name));
    const encrypted=Buffer.concat([nonce,cipher.update(bytes),cipher.final(),cipher.getAuthTag()]);
    const target=resolve(tree,name+'.bin');
    await mkdir(dirname(target),{recursive:true});
    await writeFile(target,encrypted);
  }
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)
  await seal(process.argv[2],process.argv[3],process.env.G12_SESSION_SECRET);
