import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { EditorHeader, EditorSaveState, EditorChanges, ChangesPanel, editorHeaderGhostButton } from './EditorHeader';
import { Popover, Menu, SidePanel, FirstTimeTip } from '../Overlay/Overlay';
import { Button, ButtonIcon } from '../Button/Button';
import { ButtonGroup } from '../Button/ButtonGroup';
import { DropdownItem } from '../Select/Select';
import { Breadcrumb } from '../Breadcrumb/Breadcrumb';

const meta = { title: 'Composants/Éditeur/Aperçu, brouillon, conseil, tiroir', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

/* Aperçu scindé (menu « Aperçu dans Told » / « Voir sur mon site »), détail des changements non publiés, conseil de première fois. */
export const EnTete: StoryObj = {
  name: 'En-tête : Aperçu scindé, changements, conseil',
  render: function Render() {
    const [tip, setTip] = useState(true);
    return (
      <div style={{ minHeight: 420 }}>
        <EditorHeader
          start={<><ButtonIcon icon="grid-view" label="Menu" size="sm" className={editorHeaderGhostButton} /><Breadcrumb theme="dark" items={[{ label: 'Mon projet' }]} current="Satisfaction après une action" /></>}
          onUndo={() => {}} onRedo={() => {}} canUndo canRedo={false}
          undoLabel="Annuler la modification du titre · Ctrl + Z" redoLabel="Rétablir · Ctrl + Maj + Z"
          end={<>
            <ButtonGroup appearance="inverse">
              <Button size="sm" iconLeft="view">Aperçu</Button>
              <Menu aria-label="Options d’aperçu" width={280} trigger={<ButtonIcon icon="arrow-down-01" label="Options d’aperçu" size="sm" />}>
                <DropdownItem icon="view" description="Simuler une personne, une langue, une surface">Aperçu dans Told</DropdownItem>
                <DropdownItem icon="link-03" description="app.acme.io, le brouillon en direct">Voir sur mon site</DropdownItem>
              </Menu>
            </ButtonGroup>
            <FirstTimeTip open={tip} onClose={() => setTip(false)} onNeverShow={() => {}} step={3} total={3} placement="bottom-end"
              title="Publiez quand vous êtes prêt" text="Rien n’est visible par vos visiteurs tant que vous n’avez pas publié. Votre équipe voit déjà le brouillon.">
              <Button size="sm">Publier les modifications</Button>
            </FirstTimeTip>
          </>}
          status={<>
            <EditorSaveState>Enregistré il y a 12 s</EditorSaveState>
            <Popover aria-label="Changements non publiés" placement="bottom-end" trigger={<EditorChanges>3 changements non publiés</EditorChanges>}>
              {(close) => (
                <ChangesPanel saved="Enregistré il y a 12 s"
                  audiences={[{ label: 'L’équipe', value: 'voit le brouillon' }, { label: 'Visiteurs', value: 'la version 3, en ligne depuis le 12 oct.' }]}
                  changes={[{ label: 'Question 2 reformulée' }, { label: 'Ciblage : /results ajouté', detail: 'Canaux et ciblage' }, { label: 'Couleur du bouton', detail: 'Design' }]}
                  onDiscard={close} onPublish={close} />
              )}
            </Popover>
          </>}
        />
      </div>
    );
  },
};

const Body = ({ index }: { index: number }) => (
  <div style={{ display: 'grid', gap: 12, font: '13px/18px var(--font-family-body)' }}>
    <strong>Réponse n° {index}</strong>
    <span>Note : 3 / 5</span>
    <span>« Le chargement des factures est trop lent. »</span>
  </div>
);

/* Tiroir scindé : il pousse la liste des réponses (Analyser). */
export const TiroirScinde: StoryObj = {
  name: 'Tiroir scindé (pousse le contenu)',
  render: function Render() {
    const [i, setI] = useState(12);
    const [open, setOpen] = useState(true);
    return (
      <div style={{ display: 'flex', height: 480, border: '1px solid var(--neutral-border-default)' }}>
        <main style={{ flex: 1, minWidth: 0, padding: 24, font: '13px/18px var(--font-family-body)' }}>
          <p>Liste des réponses</p>
          <Button size="sm" color="neutral" variant="secondary-outline" onClick={() => setOpen(true)}>Ouvrir la réponse {i}</Button>
        </main>
        <SidePanel mode="split" open={open} onClose={() => setOpen(false)} width={420} title="Traiter une réponse" description="Il y a 2 h · Site web"
          navigation={{ index: i, total: 96, onPrevious: () => setI(i - 1), onNext: () => setI(i + 1) }}
          footer={<><Button size="sm" color="neutral" variant="secondary-outline">Marquer comme traitée</Button><Button size="sm">Répondre</Button></>}>
          <Body index={i} />
        </SidePanel>
      </div>
    );
  },
};

/* Tiroir par-dessus avec voile. */
export const TiroirVoile: StoryObj = {
  name: 'Tiroir par-dessus (voile)',
  render: function Render() {
    const [i, setI] = useState(1);
    const [open, setOpen] = useState(true);
    return (
      <>
        <div style={{ padding: 24 }}><Button onClick={() => setOpen(true)}>Ouvrir</Button></div>
        <SidePanel open={open} onClose={() => setOpen(false)} title="Traiter une réponse" navigation={{ index: i, total: 96, onPrevious: () => setI(i - 1), onNext: () => setI(i + 1) }}>
          <Body index={i} />
        </SidePanel>
      </>
    );
  },
};
