// clean-model.js
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, flatten, prune } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';

// Register all known extensions + Draco decoder
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    'draco3d.decoder': await draco3d.createDecoderModule(),
    'draco3d.encoder': await draco3d.createEncoderModule(),
  });

async function main() {
  const input = '/Users/rohanrpoojary/Code/native/Home3D/assets/models/house.glb';
  const output = '/Users/rohanrpoojary/Code/native/Home3D/assets/models/house_stripped.glb';

  console.log(`🧩 Reading ${input} ...`);
  const doc = await io.read(input);
  const root = doc.getRoot();

  console.log('Before:', root.listExtensionsUsed().map((e) => e.extensionName));

  // Dispose unsupported material extensions
  for (const ext of root.listExtensionsUsed()) {
    if (
      ['KHR_materials_transmission', 'KHR_materials_emissive_strength'].includes(ext.extensionName)
    ) {
      console.log('Removing extension:', ext.extensionName);
      ext.dispose();
    }
  }

  // Remove those extensions from materials' extras too
  for (const material of root.listMaterials()) {
    const extras = material.getExtras();
    if (extras?.extensions) {
      delete extras.extensions.KHR_materials_transmission;
      delete extras.extensions.KHR_materials_emissive_strength;
      material.setExtras(extras);
    }

    // Also remove the attached extension objects if any
    const usedExts = material.listExtensions();
    for (const e of usedExts) {
      const name = e.extensionName;
      if (
        name === 'KHR_materials_transmission' ||
        name === 'KHR_materials_emissive_strength'
      ) {
        console.log(`Removing material extension: ${name}`);
        e.dispose();
      }
    }
  }

  // Cleanup
  await doc.transform(dedup(), prune(), flatten());

  console.log('After:', root.listExtensionsUsed().map((e) => e.extensionName));

  await io.writeBinary(doc, output);
  console.log(`✅ Saved cleaned model as ${output}`);
}

main().catch(console.error);
