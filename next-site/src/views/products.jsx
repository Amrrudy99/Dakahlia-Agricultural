import { makeT } from '@/lib/i18n';
import ProductLayout, { SpecTable, DataTable, VarCard, Chips, Foot, H3 } from '@/components/product';
import PotatoExperience from '@/components/PotatoExperience';

const desc12 = { fontSize: '14px', marginBottom: '12px' };
const descTop = { fontSize: '14px', marginTop: '8px' };

function Potatoes({ locale }) {
  const P = (k) => makeT(locale)('products.potatoes.' + k);
  return (
    <>
      <PotatoExperience locale={locale} />
      <ProductLayout locale={locale} pkey="potatoes" img="/assets/img/p-potatoes.jpg" accent={['#B98A46','#8B5E2B']} certs="BRCGS, GLOBALG.A.P., ISO 22000, ISO 9001, SEDEX/SMETA, Fair Trade, Halal." hero={false}>
      <H3 m="44px 0 20px">{P('specHeading')}</H3>
      <SpecTable caption={P('specCaption')} rows={[
        [P('spec.areaK'), P('spec.areaV')], [P('spec.seasonK'), P('spec.seasonV')],
        [P('spec.marketsK'), P('spec.marketsV')], [P('spec.labelK'), P('spec.labelV')],
        [P('spec.complianceK'), P('spec.complianceV')],
      ]} />
      <H3>{P('varietiesHeading')}</H3>
      <VarCard>
        <h4 className="h-sm">{P('salad.title')}</h4>
        <p className="muted" style={desc12}>{P('salad.desc')}</p>
        <Chips items={['Jule', 'La Vie', 'Lea']} />
        <Foot label={P('salad.packagingLabel')} text={P('salad.packaging')} />
      </VarCard>
      <VarCard>
        <h4 className="h-sm">{P('table.title')}</h4>
        <p className="muted" style={desc12}>{P('table.desc')}</p>
        <Chips items={['Arizona', 'Bellini', 'Mondial', 'Panamera', 'Paradiso', 'Spunta', 'Vogue']} />
        <Foot label={P('table.packagingLabel')} text={P('table.packaging')} />
      </VarCard>
      <VarCard>
        <h4 className="h-sm">{P('processing.title')}</h4>
        <p className="muted" style={desc12}>{P('processing.desc')}</p>
        <Chips items={['Agria', 'Caruso', 'Lady Rosetta', 'Napoleon', 'Hermes']} />
        <Foot label={P('processing.packagingLabel')} text={P('processing.packaging')} />
      </VarCard>
      </ProductLayout>
    </>
  );
}

function Citrus({ locale }) {
  const P = (k) => makeT(locale)('products.citrus.' + k);
  return (
    <ProductLayout locale={locale} pkey="citrus" img="/assets/img/p-citrus.jpg" accent={['#E8853A','#C85C1A']} certs="BRCGS, GLOBALG.A.P., SEDEX, SPRING, Rainforest Alliance.">
      <H3 m="44px 0 20px">{P('specHeading')}</H3>
      <SpecTable caption={P('specCaption')} rows={[
        [P('spec.seasonK'), P('spec.seasonV')], [P('spec.orangesK'), P('spec.orangesV')],
        [P('spec.mandarinsK'), P('spec.mandarinsV')], [P('spec.labelK'), P('spec.labelV')],
        [P('spec.marketsK'), P('spec.marketsV')],
      ]} />
      <H3>{P('varietiesHeading')}</H3>
      <VarCard>
        <h4 className="h-sm">{P('oranges.title')}</h4>
        <p className="muted" style={desc12}>{P('oranges.desc')}</p>
        <Chips items={['Valencia', 'Salustiana', 'Lane Late', 'Midknight', 'Cara Cara', 'Delta Late', P('oranges.chipMoro'), P('oranges.chipTarocco'), P('oranges.chipSanguinelli')]} />
        <Foot label={P('oranges.packagingLabel')} text={P('oranges.packaging')} />
      </VarCard>
      <VarCard>
        <h4 className="h-sm" dangerouslySetInnerHTML={{ __html: P('mandarins.title') }} />
        <p className="muted" style={desc12}>{P('mandarins.desc')}</p>
        <Chips items={['Tango', 'Honey Murcott', 'W. Murcott']} />
        <Foot label={P('mandarins.packagingLabel')} text={P('mandarins.packaging')} />
      </VarCard>
      <VarCard>
        <h4 className="h-sm" dangerouslySetInnerHTML={{ __html: P('specialty.title') }} />
        <p className="muted" style={desc12}>{P('specialty.desc')}</p>
        <Chips items={[P('specialty.chipRedGrapefruit'), P('specialty.chipPinkGrapefruit'), P('specialty.chipEurekaLemon'), P('specialty.chipKaffirLemon'), P('specialty.chipTahitiLime')]} />
        <Foot label={P('specialty.packagingLabel')} text={P('specialty.packaging')} />
      </VarCard>
    </ProductLayout>
  );
}

function Grapes({ locale }) {
  const P = (k) => makeT(locale)('products.grapes.' + k);
  const pack = (g) => <Foot label={P(g + '.packagingLabel')} text={P(g + '.packaging')} />;
  return (
    <ProductLayout locale={locale} pkey="grapes" img="/assets/img/p-grapes.jpg" accent={['#8155A6','#B07FC7']} certs="BRCGS, GLOBALG.A.P., Fair Trade, Sedex.">
      <H3 m="44px 0 20px">{P('specHeading')}</H3>
      <SpecTable caption={P('specCaption')} rows={[
        [P('spec.footprintK'), P('spec.footprintV')], [P('spec.seasonK'), P('spec.seasonV')],
        [P('spec.marketsK'), P('spec.marketsV')], [P('spec.traceabilityK'), P('spec.traceabilityV')],
        [P('spec.certsK'), P('spec.certsV')],
      ]} />
      <H3>{P('varietiesHeading')}</H3>
      <VarCard>
        <h4 className="h-sm">{P('green.title')}</h4>
        <p className="muted" style={desc12}>{P('green.desc')}</p>
        <Chips items={['Prime', 'Sugraone', 'Timpson', 'Sweet Globe', 'Autumn Crisp', 'Ivory']} />
        {pack('green')}
      </VarCard>
      <VarCard>
        <h4 className="h-sm">{P('red.title')}</h4>
        <p className="muted" style={desc12}>{P('red.desc')}</p>
        <Chips items={['Flame', 'Sweet Celebration', 'Ruby Rush', 'Bebop', 'Timco', 'Allison']} />
        {pack('red')}
      </VarCard>
      <VarCard>
        <h4 className="h-sm">{P('black.title')}</h4>
        <p className="muted" style={desc12}>{P('black.desc')}</p>
        <Chips items={['Early Pearl', 'Sweet Magic', 'Midnight Beauty', 'Sable', 'Melody']} />
        {pack('black')}
      </VarCard>
    </ProductLayout>
  );
}

function Raisins({ locale }) {
  const P = (k) => makeT(locale)('products.raisins.' + k);
  const tol = (row) => row.map((c) => P(c));
  return (
    <ProductLayout locale={locale} pkey="raisins" img="/assets/img/p-raisins.jpg" accent={['#B0792B','#6E4A1E']} certs="BRCGS, GLOBALG.A.P., ISO 22000, Halal.">
      <H3 m="44px 0 20px">{P('specHeading')}</H3>
      <SpecTable caption={P('specCaption')} rows={[
        [P('spec.originK'), P('spec.originV')], [P('spec.seasonK'), P('spec.seasonV')],
        [P('spec.moistureK'), P('spec.moistureV')], [P('spec.packagingK'), P('spec.packagingV')],
        [P('spec.certsK'), P('spec.certsV')],
      ]} />
      <H3>{P('sizeHeading')}</H3>
      <DataTable headers={[P('sizeCol1'), P('sizeCol2')]} rows={[
        [P('size.jumboK'), P('size.jumboV')], [P('size.largeK'), P('size.largeV')],
        [P('size.mediumK'), P('size.mediumV')], [P('size.smallK'), P('size.smallV')],
      ]} />
      <H3>{P('varietiesHeading')}</H3>
      {['goldenParadise', 'sultana', 'goldenSavour', 'dov'].map((v) => (
        <VarCard key={v}>
          <h4 className="h-sm">{P(v + '.title')}</h4>
          <p className="muted" style={descTop}>{P(v + '.desc')}</p>
        </VarCard>
      ))}
      <H3 m="44px 0 20px">{P('toleranceHeading')}</H3>
      <p className="muted" style={{ fontSize: '14.5px' }}>{P('toleranceLead')}</p>
      <DataTable
        style={{ fontSize: '13.5px' }}
        headers={[P('toleranceCol1'), P('toleranceCol2'), P('toleranceCol3'), P('toleranceCol4')]}
        rows={[
          tol(['tolerance.colorMinorK', 'tolerance.colorMinor1', 'tolerance.colorMinor2', 'na']),
          tol(['tolerance.colorMajorK', 'tolerance.colorMajor1', 'tolerance.colorMajor2', 'na']),
          tol(['tolerance.immatureK', 'tolerance.immature1', 'tolerance.immature2', 'na']),
          tol(['tolerance.moldK', 'tolerance.mold1', 'tolerance.mold2', 'tolerance.mold3']),
          tol(['tolerance.blemishesK', 'tolerance.blemishes1', 'tolerance.blemishes2', 'na']),
          tol(['tolerance.damagedK', 'tolerance.damaged1', 'tolerance.damaged2', 'tolerance.damaged3']),
          tol(['tolerance.sugaredK', 'tolerance.sugared1', 'tolerance.sugared2', 'tolerance.sugared3']),
          tol(['tolerance.capStemsK', 'tolerance.capStems1', 'tolerance.capStems2', 'tolerance.capStems3']),
          tol(['tolerance.looseStalksK', 'tolerance.looseStalks1', 'tolerance.looseStalks2', 'tolerance.looseStalks3']),
          tol(['tolerance.embeddedStalksK', 'tolerance.embeddedStalks1', 'tolerance.embeddedStalks2', 'tolerance.embeddedStalks3']),
          tol(['tolerance.seedTracesK', 'tolerance.seedTraces1', 'tolerance.seedTraces2', 'tolerance.seedTraces3']),
          tol(['tolerance.wholeSeedsK', 'tolerance.wholeSeeds', 'tolerance.wholeSeeds', 'tolerance.wholeSeeds']),
        ]}
      />
    </ProductLayout>
  );
}

function Dates({ locale }) {
  const P = (k) => makeT(locale)('products.dates.' + k);
  const N = (k) => P('nutrition.' + k);
  return (
    <ProductLayout locale={locale} pkey="dates" img="/assets/img/p-dates.jpg" accent={['#B5762E','#7A431A']} certs="BRCGS, ISO 22000, GLOBALG.A.P., Halal.">
      <H3 m="44px 0 20px">{P('specHeading')}</H3>
      <SpecTable caption={P('specCaption')} rows={[
        [P('spec.sizeK'), P('spec.sizeV')], [P('spec.moistureK'), P('spec.moistureV')],
        [P('spec.waterActivityK'), P('spec.waterActivityV')], [P('spec.shelfLifeK'), P('spec.shelfLifeV')],
        [P('spec.labelK'), P('spec.labelV')], [P('spec.certsK'), P('spec.certsV')],
      ]} />
      <H3>{P('qualityHeading')}</H3>
      <VarCard>
        <p className="muted" style={desc12}>{P('qualityIntro')}</p>
        <Chips items={[P('chipMould'), P('chipLiveInfestation'), P('chipDeadInfestation'), P('chipForeignMaterial'), P('chipPuffySkin')]} />
      </VarCard>
      <H3 html={P('packagingHeadingHtml')} />
      <VarCard>
        <p className="muted" style={desc12}>{P('packagingIntro')}</p>
        <Chips items={[P('chip250g'), P('chip500g'), P('chip1kg'), P('chip5kg')]} />
        <Foot label={P('loadingLabel')} text={P('loadingText')} />
      </VarCard>
      <H3>{P('nutritionHeading')}</H3>
      <DataTable headers={[P('nutrientCol'), P('valueCol')]} rows={[
        [N('energyK'), N('energyV')], [N('carbsK'), N('carbsV')], [N('fibreK'), N('fibreV')],
        [N('proteinK'), N('proteinV')], [N('sugarK'), N('sugarV')], [N('fatK'), N('fatV')],
        [N('copperK'), N('copperV')], [N('potassiumK'), N('potassiumV')], [N('b6K'), N('b6V')],
        [N('magnesiumK'), N('magnesiumV')],
      ]} />
    </ProductLayout>
  );
}

function OliveOil({ locale }) {
  const P = (k) => makeT(locale)('products.oliveOil.' + k);
  return (
    <ProductLayout locale={locale} pkey="oliveOil" img="/assets/img/p-oliveoil.jpg" accent={['#8A8B3A','#C8A96E']} certs="ISO 22000, GLOBALG.A.P., Halal.">
      <H3 m="44px 0 20px">{P('specHeading')}</H3>
      <SpecTable caption={P('specCaption')} rows={[
        [P('spec.varietiesK'), P('spec.varietiesV')], [P('spec.originK'), P('spec.originV')],
        [P('spec.availabilityK'), P('spec.availabilityV')], [P('spec.extractionK'), P('spec.extractionV')],
        [P('spec.standardsK'), P('spec.standardsV')], [P('spec.labelK'), P('spec.labelV')],
      ]} />
      <H3>{P('gradesHeading')}</H3>
      <VarCard>
        <h4 className="h-sm">{P('extraVirgin.title')}</h4>
        <p className="muted" style={descTop}>{P('extraVirgin.desc')}</p>
      </VarCard>
      <VarCard>
        <h4 className="h-sm">{P('virgin.title')}</h4>
        <p className="muted" style={descTop}>{P('virgin.desc')}</p>
      </VarCard>
      <H3>{P('packagingHeading')}</H3>
      <VarCard>
        <Chips items={[P('chipRetailBottles'), P('chipIbc'), P('chipFlexitank'), P('chipCustom')]} />
        <Foot label={P('storageLabel')} text={P('storageText')} />
      </VarCard>
    </ProductLayout>
  );
}

function TableOlives({ locale }) {
  const P = (k) => makeT(locale)('products.tableOlives.' + k);
  const V = (k) => P('varieties.' + k);
  return (
    <ProductLayout locale={locale} pkey="tableOlives" img="/assets/img/p-olives.jpg" accent={['#4E7A3A','#79C254']} certs="BRCGS, ISO 22000, GLOBALG.A.P., Halal.">
      <H3 m="44px 0 20px">{P('specHeading')}</H3>
      <SpecTable caption={P('specCaption')} rows={[
        [P('spec.packagingK'), P('spec.packagingV')], [P('spec.labelK'), P('spec.labelV')],
        [P('spec.certsK'), P('spec.certsV')],
      ]} />
      <H3 html={P('varietiesHeadingHtml')} />
      <DataTable headers={[P('varietyCol'), P('seasonCol')]} rows={[
        [V('egiziK'), V('egiziV')], [V('manzanilloK'), V('manzanilloV')], [V('picualK'), V('picualV')],
      ]} />
      <H3>{P('curingHeading')}</H3>
      <VarCard>
        <Chips items={[P('chipSaltCuring'), P('chipBrineCuring'), P('chipSpanishStyle')]} />
        <p className="muted" style={{ fontSize: '14px', marginTop: '16px' }}>{P('curingDesc')}</p>
      </VarCard>
      <H3>{P('prepHeading')}</H3>
      <VarCard>
        <Chips items={[P('chipWhole'), P('chipPitted'), P('chipSliced')]} />
        <Foot label={P('applicationsLabel')} text={P('applicationsText')} />
      </VarCard>
    </ProductLayout>
  );
}

// Sweet Potatoes — listed as a fresh-produce line in the content doc, which
// provides no detailed specs, so this page runs in `brief` mode (no at-a-glance
// or highlights) and defers specifics to the export team.
function SweetPotatoes({ locale }) {
  return (
    <ProductLayout locale={locale} pkey="sweetPotatoes" img="/assets/img/packhouse.jpg" brief
      accent={['#B98A46', '#8B5E2B']}
      certs="BRCGS, GLOBALG.A.P., ISO 22000, ISO 9001, SEDEX/SMETA, Halal." />
  );
}

// slug -> { view, pkey (locale namespace under products.*) }
export const PRODUCTS = {
  'potatoes': { view: Potatoes, pkey: 'potatoes' },
  'sweet-potatoes': { view: SweetPotatoes, pkey: 'sweetPotatoes' },
  'citrus': { view: Citrus, pkey: 'citrus' },
  'grapes': { view: Grapes, pkey: 'grapes' },
  'raisins': { view: Raisins, pkey: 'raisins' },
  'dates': { view: Dates, pkey: 'dates' },
  'olive-oil': { view: OliveOil, pkey: 'oliveOil' },
  'table-olives': { view: TableOlives, pkey: 'tableOlives' },
};
