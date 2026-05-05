import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader, ModalVariant } from '@patternfly/react-core';

type Props = {
  handleRedirect: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

const ConfirmationModal: React.FC<Props> = ({ handleRedirect }) => {
  const { t } = useTranslation('plugin__lightspeed-console-plugin');

  return (
    <Modal
      aria-describedby="modal-title-icon-description"
      className="redirect-modal"
      isOpen={true}
      variant={ModalVariant.small}
    >
      <ModalHeader
        title={t('Do you want to leave this page?')}
        titleIconVariant="warning"
      />
      <ModalBody>
        {t('Changes you made may not be saved.')}
      </ModalBody>
      <ModalFooter>
        <Button id="leave" key="leave" onClick={handleRedirect} variant="primary">
          {t('Leave')}
        </Button>
        <Button id="stay" key="stay" onClick={handleRedirect} variant="link">
          {t('Stay')}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default ConfirmationModal;
