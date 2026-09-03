import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Settings } from 'lucide-react';
import { toast } from 'sonner';

interface MaterialPrices {
  concretePerM3: number;
  steelPerKg: number;
  epsPerForm: number;
  accessories: number;
  iceflex: number;
  icfibra: number;
  icflexExternal: number;
  icflexExternalUnitsPerM2: number;
  icflexInternal: number;
  icflexInternalUnitsPerM2: number;
  icfibraPerMeter: number;
  icfibraMetersPerM2: number;
  icfibraTaxPercent: number;
  icflexDatec: number;
  icfbond: number;
  aquaIcf: number;
  aquaIcfTaxPercent: number;
  icfixaAcIII: number;
  icfixaUltra8in1: number;
  icfixaAcIIIWhite: number;
  icfixaPLWhite: number;
}

interface PriceConfigModalProps {
  prices: MaterialPrices;
  onPricesChange: (prices: MaterialPrices) => void;
}

function NumericField({
  id,
  label,
  value,
  unit,
  step = '0.01',
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  unit: string;
  step?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-semibold">{label}</Label>
      <div className="flex items-center gap-2">
        <Input id={id} type="number" min="0" step={step} value={value} onChange={(event) => onChange(event.target.value)} />
        <span className="text-xs text-gray-600 whitespace-nowrap">{unit}</span>
      </div>
    </div>
  );
}

export default function PriceConfigModal({ prices, onPricesChange }: PriceConfigModalProps) {
  const [open, setOpen] = useState(false);
  const [localPrices, setLocalPrices] = useState<MaterialPrices>(prices);

  useEffect(() => {
    if (open) setLocalPrices(prices);
  }, [open, prices]);

  const update = (field: keyof MaterialPrices, value: string) => {
    const parsed = Number(value);
    setLocalPrices((current) => ({ ...current, [field]: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0 }));
  };

  const handleSave = () => {
    onPricesChange(localPrices);
    toast.success('Preços e rendimentos atualizados com sucesso!', { duration: 2200, position: 'top-center' });
    setOpen(false);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline" size="sm" className="gap-2">
        <Settings className="w-4 h-4" />
        Configurar Preços
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[680px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Preços e rendimentos dos materiais</DialogTitle>
            <DialogDescription>
              Os valores ficam salvos neste navegador. Informe o rendimento real de cada acabamento para obter o custo correto por m².
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <section className="space-y-3">
              <h3 className="font-bold text-gray-800 border-b pb-2">Parede ICF — obra cinza</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <NumericField id="concrete" label="Concreto" value={localPrices.concretePerM3} unit="R$/m³" onChange={(value) => update('concretePerM3', value)} />
                <NumericField id="steel" label="Aço de reforço" value={localPrices.steelPerKg} unit="R$/kg" onChange={(value) => update('steelPerKg', value)} />
                <NumericField id="eps" label="Forma/bloco EPS" value={localPrices.epsPerForm} unit="R$/forma" onChange={(value) => update('epsPerForm', value)} />
                <div className="text-xs text-gray-600 bg-blue-50 rounded p-3 self-end">Consumo fixado: <strong>2 formas EPS por m²</strong>; bloco padrão de 1,25 m × 0,40 m.</div>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="font-bold text-gray-800 border-b pb-2">Acabamentos dos dois lados</h3>
              <p className="text-xs text-gray-600">O custo por m² utiliza os produtos externo e interno multiplicados pelo consumo configurado. Como o rendimento não foi informado, o valor inicial é 1 unidade/m² e pode ser alterado.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <NumericField id="icflexExternal" label="ICFlex Externo Verde" value={localPrices.icflexExternal} unit="R$/un" onChange={(value) => update('icflexExternal', value)} />
                <NumericField id="icflexExternalUnitsPerM2" label="Consumo externo" value={localPrices.icflexExternalUnitsPerM2} unit="un/m²" onChange={(value) => update('icflexExternalUnitsPerM2', value)} />
                <NumericField id="icflexInternal" label="ICFlex Interno Laranja" value={localPrices.icflexInternal} unit="R$/un" onChange={(value) => update('icflexInternal', value)} />
                <NumericField id="icflexInternalUnitsPerM2" label="Consumo interno" value={localPrices.icflexInternalUnitsPerM2} unit="un/m²" onChange={(value) => update('icflexInternalUnitsPerM2', value)} />
                <NumericField id="icfibraPerMeter" label="ICFibra Metro" value={localPrices.icfibraPerMeter} unit="R$/m" onChange={(value) => update('icfibraPerMeter', value)} />
                <NumericField id="icfibraMetersPerM2" label="Consumo ICFibra" value={localPrices.icfibraMetersPerM2} unit="m/m²" onChange={(value) => update('icfibraMetersPerM2', value)} />
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="font-bold text-gray-800 border-b pb-2">Produtos complementares editáveis</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <NumericField id="icflexDatec" label="ICFLEX Datec" value={localPrices.icflexDatec} unit="R$/un" onChange={(value) => update('icflexDatec', value)} />
                <NumericField id="icfbond" label="ICFbond Balde" value={localPrices.icfbond} unit="R$/un" onChange={(value) => update('icfbond', value)} />
                <NumericField id="aquaIcf" label="AquaICF Balde 20 kg" value={localPrices.aquaIcf} unit="R$/un" onChange={(value) => update('aquaIcf', value)} />
                <NumericField id="aquaIcfTaxPercent" label="Acréscimo AquaICF" value={localPrices.aquaIcfTaxPercent} unit="%" onChange={(value) => update('aquaIcfTaxPercent', value)} />
                <NumericField id="icfibraTaxPercent" label="Acréscimo ICFibra" value={localPrices.icfibraTaxPercent} unit="%" onChange={(value) => update('icfibraTaxPercent', value)} />
                <NumericField id="icfixaAcIII" label="ICFixa ACIII" value={localPrices.icfixaAcIII} unit="R$/un" onChange={(value) => update('icfixaAcIII', value)} />
                <NumericField id="icfixaUltra8in1" label="ICFixa Ultra 8 em 1" value={localPrices.icfixaUltra8in1} unit="R$/un" onChange={(value) => update('icfixaUltra8in1', value)} />
                <NumericField id="icfixaAcIIIWhite" label="ICFixa ACIII Branca" value={localPrices.icfixaAcIIIWhite} unit="R$/un" onChange={(value) => update('icfixaAcIIIWhite', value)} />
                <NumericField id="icfixaPLWhite" label="ICFixa PL 8 em 1 Branca" value={localPrices.icfixaPLWhite} unit="R$/un" onChange={(value) => update('icfixaPLWhite', value)} />
              </div>
              <p className="text-xs text-gray-500">Os produtos complementares permanecem disponíveis no orçamento geral. Eles só entram no custo da parede cinza quando houver consumo por m² definido.</p>
            </section>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="button" onClick={handleSave} className="bg-green-600 hover:bg-green-700">Salvar preços</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
